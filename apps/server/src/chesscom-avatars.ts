import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { FastifyInstance } from "fastify";

/**
 * Chess.com profile pictures of opponents, served by us: the app never calls Chess.com itself
 * (no tracking of players by a third party), and each picture is fetched once a week at most.
 * Public data only (the picture shown on the player's public Chess.com page).
 */
const KEEP_MS = 7 * 86_400_000;
const MAX_BYTES = 300 * 1024;
const MAX_FILES = 5000;
const HEADERS = { "User-Agent": "chess-study-client/0.3" };
const TYPES: Record<string, string> = { jpg: "image/jpeg", png: "image/png", gif: "image/gif", webp: "image/webp" };

export function registerChessComAvatars(app: FastifyInstance, dir: string): void {
  fs.mkdirSync(dir, { recursive: true });
  const base = (user: string) => path.join(dir, createHash("sha256").update(user).digest("hex").slice(0, 32));
  /** Running downloads, so that 20 cards asking for the same player make one request */
  const pending = new Map<string, Promise<string | null>>();

  /** Cached file of this player (".none" when they have no picture), refreshed after a week */
  const fetchAvatar = async (user: string): Promise<string | null> => {
    const stem = base(user);
    for (const ext of [...Object.keys(TYPES), "none"]) {
      const f = `${stem}.${ext}`;
      if (fs.existsSync(f) && Date.now() - fs.statSync(f).mtimeMs < KEEP_MS) return ext === "none" ? null : f;
    }
    const res = await fetch(`https://api.chess.com/pub/player/${encodeURIComponent(user)}`, { headers: HEADERS, signal: AbortSignal.timeout(6000) });
    if (res.status === 404) {
      fs.writeFileSync(`${stem}.none`, "");
      return null;
    }
    if (!res.ok) throw new Error(`Chess.com ${res.status}`);
    const url = ((await res.json()) as { avatar?: unknown }).avatar;
    // Only Chess.com's own image host
    if (typeof url !== "string" || !/^https:\/\/images\.chesscomfiles\.com\//.test(url)) {
      fs.writeFileSync(`${stem}.none`, "");
      return null;
    }
    const ext = (/\.(jpe?g|png|gif|webp)(?:\?|$)/i.exec(url)?.[1] ?? "jpg").toLowerCase().replace("jpeg", "jpg");
    const img = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(6000) });
    const bytes = Buffer.from(await img.arrayBuffer());
    if (!img.ok || bytes.length > MAX_BYTES) {
      fs.writeFileSync(`${stem}.none`, "");
      return null;
    }
    for (const old of Object.keys(TYPES)) fs.rmSync(`${stem}.${old}`, { force: true });
    fs.rmSync(`${stem}.none`, { force: true });
    fs.writeFileSync(`${stem}.${ext}`, bytes);
    return `${stem}.${ext}`;
  };

  const purge = () => {
    const files = fs.readdirSync(dir).map((f) => ({ f, t: fs.statSync(path.join(dir, f)).mtimeMs }));
    files
      .filter((x, i, all) => Date.now() - x.t > 4 * KEEP_MS || (all.length > MAX_FILES && i < all.length - MAX_FILES))
      .forEach((x) => fs.rmSync(path.join(dir, x.f), { force: true }));
  };
  purge();
  setInterval(purge, 24 * 3600_000).unref();

  app.get<{ Params: { user: string } }>(
    "/api/chesscom/avatar/:user",
    {
      schema: { params: { type: "object", properties: { user: { type: "string", pattern: "^[A-Za-z0-9_-]{2,40}$" } } } },
      config: { rateLimit: { max: 300, timeWindow: "1 minute" } },
    },
    async (request, reply) => {
      const user = request.params.user.toLowerCase();
      let job = pending.get(user);
      if (!job) {
        job = fetchAvatar(user).finally(() => pending.delete(user));
        pending.set(user, job);
      }
      const file = await job.catch(() => null);
      // No picture: an empty answer (the app shows the initial), without an error in the console
      if (!file) return reply.status(204).header("Cache-Control", "public, max-age=86400").send();
      return reply
        .type(TYPES[path.extname(file).slice(1)] ?? "image/jpeg")
        .header("Cache-Control", "public, max-age=604800")
        .send(fs.readFileSync(file));
    },
  );
}
