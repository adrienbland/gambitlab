import type { BotInvite } from "@gambitlab/protocol";
import { authed } from "./account";

/** Same shapes as the server (apps/server/src/social.ts). */
export interface SocialPerson {
  /** The #number after the pseudo */
  tag?: string | null;
  /** Equipped title id, or null */
  title?: string | null;
  id: string;
  name: string;
  avatar: string;
  color: string;
  /** Own picture ("/api/photos/..."), or null */
  photo?: string | null;
}
export interface SocialFriend extends SocialPerson {
  status: "online" | "playing" | "offline";
  lastSeen: number | null;
  unread: number;
  /** This friend's invite waiting for an answer */
  invite?: { id: string; roomCode: string; modeName?: string };
}
export interface SocialInvite {
  id: string;
  from: SocialPerson;
  roomCode: string;
  modeName?: string;
  createdAt: number;
}
export interface SocialState {
  friendCode: string;
  /** "Adrien#CEO": what friends type to add me */
  handle?: string;
  friends: SocialFriend[];
  incoming: SocialPerson[];
  outgoing: SocialPerson[];
  blocked: SocialPerson[];
  invites: SocialInvite[];
  /** Bots sent by friends, to be played */
  botInvites?: BotInvite[];
}
export interface ChatMessage {
  id: number;
  mine: boolean;
  text: string;
  at: number;
  read: boolean;
  /** A game invite kept in the conversation; "valid" while the room still waits */
  invite?: { roomCode: string; modeName?: string; valid: boolean; inviteId?: string };
}
export type Activity = "home" | "bot" | "room" | "analysis";

const post = <T>(url: string, path: string, body?: unknown) =>
  authed<T>(url, path, { method: "POST", ...(body !== undefined && { body: JSON.stringify(body) }) });
const del = <T>(url: string, path: string) => authed<T>(url, path, { method: "DELETE" });

export const ping = (url: string, activity: Activity) => post<SocialState>(url, "/api/social/ping", { activity });
export const addFriend = (url: string, code: string) => post<SocialState>(url, "/api/friends", { code });
export const acceptFriend = (url: string, id: string) => post<SocialState>(url, `/api/friends/${id}/accept`);
export const removeFriend = (url: string, id: string) => del<SocialState>(url, `/api/friends/${id}`);
export const blockPlayer = (url: string, id: string) => post<SocialState>(url, `/api/blocks/${id}`);
export const unblockPlayer = (url: string, id: string) => del<SocialState>(url, `/api/blocks/${id}`);
export const fetchMessages = (url: string, id: string, after = 0) => authed<ChatMessage[]>(url, `/api/messages/${id}?after=${after}`);
export const sendMessage = (url: string, id: string, text: string) => post<{ id: number }>(url, `/api/messages/${id}`, { text });
export const reportMessage = (url: string, messageId: number) => post<{ ok: true }>(url, `/api/messages/${messageId}/report`);
/** A friend's profile page: pseudo, avatar, presentation, figures and last games (unless hidden). */
export const fetchFriendProfile = (url: string, id: string) =>
  authed<import("@gambitlab/protocol").FriendProfileResponse>(url, `/api/friends/${id}/profile`);
export const sendInvite = (url: string, friendId: string, roomCode: string) => post<{ id: string }>(url, "/api/invites", { friendId, roomCode });
export const dismissInvite = (url: string, id: string) => del<{ ok: true }>(url, `/api/invites/${id}`);

/** "il y a 5 min", for the last time a friend was seen. */
export function seenAgo(at: number | null): string {
  if (!at) return "hors ligne";
  const min = Math.round((Date.now() - at) / 60_000);
  if (min < 60) return `vu il y a ${Math.max(1, min)} min`;
  const h = Math.round(min / 60);
  return h < 48 ? `vu il y a ${h} h` : `vu il y a ${Math.round(h / 24)} jours`;
}
