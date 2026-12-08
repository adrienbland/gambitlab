import type { FastifyInstance } from "fastify";

/**
 * Lichess public databases, through our server (the app never calls Lichess itself; a position is
 * the only thing sent): endgame tablebases (7 pieces or fewer) and the masters' opening explorer.
 * Answers are kept in memory, so a position asked again does not leave the server.
 */
const CACHE_MAX = 5000;
const cache = new Map<string, unknown>();
const remember = (key: string, value: unknown) => {
  if (cache.size >= CACHE_MAX) cache.delete(cache.keys().next().value!);
  cache.set(key, value);
};

const FEN = /^[1-8pnbrqkPNBRQK/]{15,90} [wb] (-|[KQkq]{1,4}) (-|[a-h][36]) \d{1,3} \d{1,4}$/;

async function lichess(url: string): Promise<unknown> {
  const hit = cache.get(url);
  if (hit) return hit;
  const res = await fetch(url, { headers: { "User-Agent": "GambitLab-server", Accept: "application/json" }, signal: AbortSignal.timeout(6000) });
  if (!res.ok) throw new Error(`Lichess ${res.status}`);
  const body = (await res.json()) as unknown;
  remember(url, body);
  return body;
}

export function registerLichessRoutes(app: FastifyInstance): void {
  const route = (path: string, base: string, maxPieces?: number) =>
    app.get<{ Querystring: { fen?: string } }>(path, { config: { rateLimit: { max: 120, timeWindow: "1 minute" } } }, async (request, reply) => {
      const fen = String(request.query.fen ?? "").trim();
      if (!FEN.test(fen)) return reply.status(400).send({ error: "Position invalide." });
      if (maxPieces && fen.split(" ")[0]!.replace(/[^a-zA-Z]/g, "").length > maxPieces) return reply.status(400).send({ error: "Trop de pièces pour les tables." });
      try {
        return reply.header("Cache-Control", "public, max-age=86400").send(await lichess(`${base}?fen=${encodeURIComponent(fen)}`));
      } catch {
        return reply.status(502).send({ error: "Base de Lichess indisponible pour l'instant." });
      }
    });
  route("/api/lichess/tablebase", "https://tablebase.lichess.ovh/standard", 7);
  route("/api/lichess/masters", "https://explorer.lichess.ovh/masters");
}
