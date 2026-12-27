import type { FastifyInstance } from "fastify";
import type { AccountsApi } from "./accounts.js";

/**
 * Keyboard lights: the game of one player is drawn on their keyboard by another program of theirs.
 * The page says what to draw, this server hands it on (the key never leaves it).
 *   LIGHTS_URL    where it goes: POST { picture?, effects? }, answers { lit }
 *   LIGHTS_KEY    sent as a Bearer token
 *   LIGHTS_USERS  account ids allowed to use it, separated by commas
 */
export function registerLightRoutes(app: FastifyInstance, { requireUser, userIdOf }: Pick<AccountsApi, "requireUser" | "userIdOf">, env: NodeJS.ProcessEnv = process.env): void {
  const { LIGHTS_URL: url, LIGHTS_KEY: key, LIGHTS_USERS: users = "" } = env;
  const allowed = new Set(url && key ? users.split(",").map((s) => s.trim()).filter(Boolean) : []);

  app.get("/api/lights", { preHandler: requireUser }, async (request) => ({ on: allowed.has(userIdOf(request)) }));
  app.post("/api/lights", { preHandler: requireUser, bodyLimit: 16_384, config: { rateLimit: { max: 120, timeWindow: "1 minute" } } }, async (request) => {
    if (!allowed.has(userIdOf(request))) throw Object.assign(new Error("Pas de clavier à allumer."), { statusCode: 404 });
    const res = await fetch(url!, {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify(request.body ?? {}),
      signal: AbortSignal.timeout(3000),
    }).catch(() => null);
    if (!res?.ok) return { lit: false };
    return { lit: ((await res.json().catch(() => null)) as { lit?: boolean } | null)?.lit === true };
  });
}
