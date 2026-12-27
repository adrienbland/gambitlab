import { eloOfLevel, levelOf, type ArenaRequest, type BotGameInput, type BotLesson, type BotMemory, type BotRun, type BotsState, type MadeBot, type MadeBotInput } from "@gambitlab/protocol";
import { authed } from "./account";

/** Bots made by players: same routes as the server (apps/server/src/bots.ts), signed in only. */
const send = <T>(url: string, method: "POST" | "PUT" | "DELETE", path: string, body: unknown = {}) => authed<T>(url, path, { method, body: JSON.stringify(body) });

export const fetchBots = (url: string) => authed<BotsState>(url, "/api/bots");
export const saveBot = (url: string, id: string | null, bot: MadeBotInput) =>
  id ? send<MadeBot>(url, "PUT", `/api/bots/${id}`, bot) : send<MadeBot>(url, "POST", "/api/bots", bot);
export const resetBot = (url: string, id: string) => send<MadeBot>(url, "POST", `/api/bots/${id}/reset`);
export const deleteBot = (url: string, id: string) => send<{ ok: true }>(url, "DELETE", `/api/bots/${id}`);
export const fetchMemory = (url: string, id: string) => authed<BotMemory>(url, `/api/bots/${id}/memory`);
export const teachBot = (url: string, id: string, game: BotGameInput) => send<BotLesson>(url, "POST", `/api/bots/${id}/game`, game);
/** Sends one's bot to a friend, to be played when they like */
export const sendBot = (url: string, id: string, friendId: string, counts: boolean) => send<{ ok: true }>(url, "POST", `/api/bots/${id}/invite`, { friendId, counts });
export const answerBot = (url: string, inviteId: string, take: boolean) => send<{ ok: true }>(url, "POST", `/api/bots/invites/${inviteId}`, { take });
export const startArena = (url: string, request: ArenaRequest) => send<BotRun>(url, "POST", "/api/bots/arena", request);
export const fetchRun = (url: string, id: string) => authed<BotRun>(url, `/api/bots/runs/${id}`);
export const stopRun = (url: string, id: string) => send<{ ok: true }>(url, "DELETE", `/api/bots/runs/${id}`);

/** What the app keeps of the bot being played: its brain stays on the server */
export type MadeRef = Pick<MadeBot, "id" | "name" | "role" | "look" | "lines"> & { level: number };
export const refOf = ({ id, name, role, look, lines, xp }: MadeBot): MadeRef => ({ id, name, role, look, lines, level: levelOf(xp) });
export const eloOfRef = (b: MadeRef) => eloOfLevel(b.level);
