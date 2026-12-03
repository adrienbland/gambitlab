import { createHash, timingSafeEqual } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { FastifyInstance } from "fastify";

const MAX_BYTES = 6 * 1024 * 1024;
const MAX_VAULTS = 300;
/** Unused copies are dropped (stated in the privacy policy). */
export const SYNC_KEEP_DAYS = 400;

interface Vault {
  version: number;
  tokenHash: string;
  data: string;
}

/**
 * Encrypted copies of players' data. The server only ever sees ciphertext: the id and the token
 * are derived from the player's code, which never leaves their devices.
 */
export function registerSyncRoutes(app: FastifyInstance, dir: string): void {
  fs.mkdirSync(dir, { recursive: true });
  const fileOf = (id: string) => path.join(dir, `${id}.json`);
  const hash = (token: string) => createHash("sha256").update(token).digest();

  const purge = () => {
    const limit = Date.now() - SYNC_KEEP_DAYS * 86_400_000;
    for (const f of fs.readdirSync(dir)) {
      if (fs.statSync(path.join(dir, f)).mtimeMs < limit) fs.unlinkSync(path.join(dir, f));
    }
  };
  purge();
  setInterval(purge, 24 * 3600_000).unref();

  /** undefined: no such vault. null: wrong token. */
  const open = (id: string, token: unknown): Vault | null | undefined => {
    if (!fs.existsSync(fileOf(id))) return undefined;
    const vault = JSON.parse(fs.readFileSync(fileOf(id), "utf8")) as Vault;
    const given = hash(typeof token === "string" ? token : "");
    return timingSafeEqual(given, Buffer.from(vault.tokenHash, "hex")) ? vault : null;
  };
  const write = (id: string, vault: Vault) => {
    fs.writeFileSync(`${fileOf(id)}.tmp`, JSON.stringify(vault), { mode: 0o600 });
    fs.renameSync(`${fileOf(id)}.tmp`, fileOf(id));
  };
  const schema = {
    params: { type: "object", properties: { id: { type: "string", pattern: "^[a-f0-9]{32}$" } } },
  } as const;
  const config = { rateLimit: { max: 120, timeWindow: "1 minute" } };

  app.get<{ Params: { id: string } }>("/api/sync/:id", { schema, config }, async (request, reply) => {
    const vault = open(request.params.id, request.headers["x-sync-token"]);
    if (vault === undefined) return reply.status(404).send({ error: "Aucune copie." });
    if (vault === null) return reply.status(403).send({ error: "Accès refusé." });
    fs.utimesSync(fileOf(request.params.id), new Date(), new Date()); // still in use
    return reply.header("Cache-Control", "no-store").send({ version: vault.version, data: vault.data });
  });

  app.put<{ Params: { id: string }; Body: { version?: unknown; data?: unknown } }>(
    "/api/sync/:id",
    { schema, config, bodyLimit: MAX_BYTES },
    async (request, reply) => {
      const { id } = request.params;
      const token = request.headers["x-sync-token"];
      const { version, data } = request.body ?? {};
      if (
        typeof token !== "string" || !/^[a-f0-9]{64}$/.test(token) ||
        typeof data !== "string" || !/^[A-Za-z0-9+/=]+$/.test(data) ||
        typeof version !== "number" || !Number.isInteger(version)
      ) {
        return reply.status(400).send({ error: "Données invalides." });
      }
      const vault = open(id, token);
      if (vault === null) return reply.status(403).send({ error: "Accès refusé." });
      // Someone else wrote meanwhile: the client merges and retries
      if ((vault?.version ?? 0) !== version) return reply.status(409).send({ error: "Version dépassée." });
      if (!vault && fs.readdirSync(dir).length >= MAX_VAULTS) {
        return reply.status(503).send({ error: "Plus de place pour de nouvelles synchronisations." });
      }
      write(id, { version: version + 1, tokenHash: hash(token).toString("hex"), data });
      return { version: version + 1 };
    },
  );

  app.delete<{ Params: { id: string } }>("/api/sync/:id", { schema, config }, async (request, reply) => {
    const vault = open(request.params.id, request.headers["x-sync-token"]);
    if (vault === null) return reply.status(403).send({ error: "Accès refusé." });
    if (vault) fs.unlinkSync(fileOf(request.params.id));
    return { ok: true };
  });
}
