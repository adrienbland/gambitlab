import fs from "node:fs";
import path from "node:path";
import type { FastifyInstance } from "fastify";

interface Manifest {
  version: string;
  notes: string;
  pub_date: string;
  platforms: Record<string, { signature: string; url: string }>;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Serves the signed installers, the updater manifest and a small download page. */
export function registerUpdateRoutes(app: FastifyInstance, dir: string): void {
  const readManifest = (): Manifest | null => {
    try {
      return JSON.parse(fs.readFileSync(path.join(dir, "latest.json"), "utf8")) as Manifest;
    } catch {
      return null;
    }
  };

  app.get("/updates/latest.json", async (_request, reply) => {
    const manifest = readManifest();
    if (!manifest) return reply.status(404).send({ error: "Aucune version publiée." });
    return reply.header("Cache-Control", "no-cache").send(manifest);
  });

  app.get<{ Params: { name: string } }>("/updates/files/:name", async (request, reply) => {
    const { name } = request.params;
    const file = path.join(dir, "files", name);
    // Plain installer names only: no separators, no dotfiles
    if (!/^[A-Za-z0-9][A-Za-z0-9._-]*\.(exe|AppImage)$/.test(name) || !fs.existsSync(file)) {
      return reply.status(404).send({ error: "Fichier introuvable." });
    }
    return reply
      .header("Content-Type", "application/octet-stream")
      .header("Content-Length", fs.statSync(file).size)
      .header("Content-Disposition", `attachment; filename="${name}"`)
      .send(fs.createReadStream(file));
  });

  app.get("/", async (_request, reply) => {
    const m = readManifest();
    const link = (platform: string, label: string) => {
      const url = m?.platforms[platform]?.url;
      return url ? `<p><a href="${escapeHtml(new URL(url).pathname)}">${label}</a></p>` : "";
    };
    const body = m
      ? `<p>Version ${escapeHtml(m.version)}</p>
${link("windows-x86_64", "Télécharger pour Windows")}
${link("linux-x86_64", "Télécharger pour Linux (AppImage)")}
<h2>Nouveautés</h2><pre>${escapeHtml(m.notes)}</pre>`
      : "<p>Aucune version publiée pour l'instant.</p>";
    return reply.type("text/html; charset=utf-8").send(`<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>GambitLab</title><style>body{font-family:system-ui;background:#0c0d10;color:#e4e4e7;max-width:40rem;margin:4rem auto;padding:0 1rem}a{color:#f59e0b;font-weight:700}pre{white-space:pre-wrap;font-family:inherit}</style>
</head><body><h1>GambitLab</h1>${body}</body></html>`);
  });
}
