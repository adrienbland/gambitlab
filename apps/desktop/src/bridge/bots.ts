import type { ArenaRequest, BotRun, BotsState, BotVersion, LessonSource, MadeBot, MadeBotInput } from "@gambitlab/protocol";
import type { BotBook, BrainMove } from "@gambitlab/chess-core";
import { authed } from "./account";

/** Bots made by players: same routes as the server (apps/server/src/bots.ts), signed in only. */
const send = <T>(url: string, method: "POST" | "PUT" | "DELETE", path: string, body: unknown = {}) => authed<T>(url, path, { method, body: JSON.stringify(body) });

export const fetchBots = (url: string) => authed<BotsState>(url, "/api/bots");
export const saveBot = (url: string, id: string | null, bot: MadeBotInput) =>
  id ? send<MadeBot>(url, "PUT", `/api/bots/${id}`, bot) : send<MadeBot>(url, "POST", "/api/bots", bot);
export const copyBot = (url: string, id: string) => send<MadeBot>(url, "POST", `/api/bots/${id}/copy`);
export const deleteBot = (url: string, id: string) => send<{ ok: true }>(url, "DELETE", `/api/bots/${id}`);
export const fetchVersions = (url: string, id: string) => authed<BotVersion[]>(url, `/api/bots/${id}/versions`);
export const restoreVersion = (url: string, id: string, n: number) => send<MadeBot>(url, "POST", `/api/bots/${id}/versions/${n}`);
export const fetchBook = (url: string, id: string) => authed<BotBook>(url, `/api/bots/${id}/book`);
export const lookAt = (url: string, fens: string[], elo: number, net?: number) => send<BrainMove[][]>(url, "POST", "/api/bots/look", { fens, elo, net });
export const startLesson = (url: string, id: string, source: LessonSource, keepLevel: boolean) => send<BotRun>(url, "POST", `/api/bots/${id}/lesson`, { source, keepLevel });
export const startArena = (url: string, request: ArenaRequest) => send<BotRun>(url, "POST", "/api/bots/arena", request);
export const fetchRun = (url: string, id: string) => authed<BotRun>(url, `/api/bots/runs/${id}`);
export const stopRun = (url: string, id: string) => send<{ ok: true }>(url, "DELETE", `/api/bots/runs/${id}`);

/** What the app keeps of the bot being played: its brain stays on the server */
export type MadeRef = Pick<MadeBot, "id" | "name" | "role" | "look" | "lines" | "elo">;
export const refOf = ({ id, name, role, look, lines, elo }: MadeBot): MadeRef => ({ id, name, role, look, lines, elo });
