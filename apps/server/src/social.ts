import { randomBytes } from "node:crypto";
import type { FastifyInstance } from "fastify";
import type { AccountsApi } from "./accounts.js";
import { profileInsights, type ProfileGameLike } from "@gambitlab/chess-core";
import { BotLookSchema, parseHandle, type BotInvite, type FriendProfileResponse, type PuzzleStats, type SharedGame } from "@gambitlab/protocol";
import { parisDate, previousDay } from "./puzzles.js";
import { storySummary, type Save } from "./titles.js";

/**
 * Friends, presence, messages and game invites, for signed-in players only.
 * Friends are added with their pseudo#number ("Garix#4821") or their friend code: never by
 * pseudo alone, so that nobody can be found without sharing their number. Messages go between friends only, are kept 30 days, can be reported.
 */

const MESSAGE_DAYS = 30;
const MESSAGE_MAX = 500;
const ONLINE_MS = 45_000;
const INVITE_MS = 10 * 60_000;
const MAX_FRIENDS = 300;

export type Activity = "home" | "bot" | "room" | "analysis";
export interface SocialPerson {
  id: string;
  name: string;
  avatar: string;
  color: string;
  /** Own picture ("/api/photos/..."), or null */
  photo: string | null;
  /** Equipped title id, or null */
  title: string | null;
  /** The #number after the pseudo */
  tag?: string | null;
}
export interface SocialFriend extends SocialPerson {
  status: "online" | "playing" | "offline";
  lastSeen: number | null;
  unread: number;
  /** This friend's invite waiting for me, to answer from the list */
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
  /** "Adrien#CEO": what friends type to add me (since 0.7.26) */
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
  /** A game invite kept in the conversation; "valid" while the room still waits for this friend */
  invite?: { roomCode: string; modeName?: string; valid: boolean; inviteId?: string };
}

const clean = (raw: unknown, max: number) =>
  typeof raw === "string" ? [...raw.replace(/[\p{Cc}\p{Cf}]/gu, (c) => (c === "\n" ? "\n" : "")).trim()].slice(0, max).join("").trim() : "";
const pair = (a: string, b: string) => (a < b ? [a, b] : [b, a]) as [string, string];

export function registerSocialRoutes(
  app: FastifyInstance,
  {
    accounts,
    roomInfo,
    onReport,
    botInvites,
  }: {
    accounts: AccountsApi;
    /** The room exists and is waiting for a player */
    roomInfo: (code: string) => { roomCode: string; modeName?: string } | null;
    onReport: (detail: string) => void;
    botInvites: (me: string) => BotInvite[];
  },
): { areFriends: (a: string, b: string) => boolean; friendsOf: (id: string) => string[] } {
  const { db, requireUser, userIdOf } = accounts;
  db.exec(`
    CREATE TABLE IF NOT EXISTS friend_codes (
      user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, code TEXT NOT NULL UNIQUE
    );
    CREATE TABLE IF NOT EXISTS friendships (
      a TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      b TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      status TEXT NOT NULL, requested_by TEXT NOT NULL, created_at INTEGER NOT NULL,
      PRIMARY KEY (a, b)
    );
    CREATE TABLE IF NOT EXISTS blocks (
      blocker TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      blocked TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at INTEGER NOT NULL, PRIMARY KEY (blocker, blocked)
    );
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      from_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      to_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      body TEXT NOT NULL, created_at INTEGER NOT NULL, read_at INTEGER, reported INTEGER NOT NULL DEFAULT 0
    );
    CREATE INDEX IF NOT EXISTS messages_pair ON messages (from_id, to_id, created_at);
  `);
  // Invites are also written in the conversation (added after the first version of the table)
  const msgColumns = (db.prepare("PRAGMA table_info(messages)").all() as { name: string }[]).map((c) => c.name);
  if (!msgColumns.includes("room_code")) db.exec("ALTER TABLE messages ADD COLUMN room_code TEXT");
  if (!msgColumns.includes("mode_name")) db.exec("ALTER TABLE messages ADD COLUMN mode_name TEXT");

  const q = {
    code: db.prepare("SELECT code FROM friend_codes WHERE user_id = ?"),
    addCode: db.prepare("INSERT INTO friend_codes (user_id, code) VALUES (?, ?)"),
    byCode: db.prepare("SELECT user_id FROM friend_codes WHERE code = ?"),
    person: db.prepare(
      "SELECT id, name, avatar, color, CASE WHEN photo_v > 0 THEN '/api/photos/' || id || '?v=' || photo_v END AS photo, title, tag FROM users WHERE id = ?",
    ),
    friendship: db.prepare("SELECT status, requested_by FROM friendships WHERE a = ? AND b = ?"),
    friendships: db.prepare("SELECT a, b, status, requested_by FROM friendships WHERE a = ? OR b = ?"),
    request: db.prepare("INSERT INTO friendships (a, b, status, requested_by, created_at) VALUES (?, ?, 'pending', ?, ?)"),
    accept: db.prepare("UPDATE friendships SET status = 'accepted' WHERE a = ? AND b = ?"),
    unfriend: db.prepare("DELETE FROM friendships WHERE a = ? AND b = ?"),
    block: db.prepare("INSERT OR IGNORE INTO blocks (blocker, blocked, created_at) VALUES (?, ?, ?)"),
    unblock: db.prepare("DELETE FROM blocks WHERE blocker = ? AND blocked = ?"),
    blockedEither: db.prepare("SELECT 1 FROM blocks WHERE (blocker = ? AND blocked = ?) OR (blocker = ? AND blocked = ?)"),
    blockedBy: db.prepare("SELECT blocked FROM blocks WHERE blocker = ?"),
    unread: db.prepare("SELECT from_id, COUNT(*) n FROM messages WHERE to_id = ? AND read_at IS NULL GROUP BY from_id"),
    send: db.prepare("INSERT INTO messages (from_id, to_id, body, created_at) VALUES (?, ?, ?, ?)"),
    sendInvite: db.prepare("INSERT INTO messages (from_id, to_id, body, created_at, room_code, mode_name) VALUES (?, ?, ?, ?, ?, ?)"),
    conversation: db.prepare(
      `SELECT id, from_id, body, created_at, read_at, room_code, mode_name FROM messages
       WHERE ((from_id = ? AND to_id = ?) OR (from_id = ? AND to_id = ?)) AND id > ?
       ORDER BY id DESC LIMIT 100`,
    ),
    markRead: db.prepare("UPDATE messages SET read_at = ? WHERE to_id = ? AND from_id = ? AND read_at IS NULL"),
    message: db.prepare("SELECT id, from_id, to_id, body FROM messages WHERE id = ?"),
    report: db.prepare("UPDATE messages SET reported = 1 WHERE id = ?"),
    purge: db.prepare("DELETE FROM messages WHERE created_at < ? AND reported = 0"),
    purgeReported: db.prepare("DELETE FROM messages WHERE created_at < ?"),
  };
  const purge = () => {
    q.purge.run(Date.now() - MESSAGE_DAYS * 86_400_000);
    q.purgeReported.run(Date.now() - 365 * 86_400_000); // kept a year at most once reported
  };
  purge();
  setInterval(purge, 6 * 3_600_000).unref();

  const presence = new Map<string, { at: number; activity: Activity }>();
  const invites = new Map<string, SocialInvite & { to: string }>();

  const codeOf = (userId: string): string => {
    const row = q.code.get(userId) as { code: string } | undefined;
    if (row) return row.code;
    const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    for (;;) {
      const code = Array.from(randomBytes(6), (b) => letters[b % letters.length]).join("");
      if (!q.byCode.get(code)) {
        q.addCode.run(userId, code);
        return code;
      }
    }
  };
  const personOf = (id: string) => q.person.get(id) as SocialPerson | undefined;
  const blocked = (a: string, b: string) => Boolean(q.blockedEither.get(a, b, b, a));
  const areFriends = (a: string, b: string) => {
    const [x, y] = pair(a, b);
    return (q.friendship.get(x, y) as { status: string } | undefined)?.status === "accepted";
  };

  const stateOf = (me: string): SocialState => {
    const now = Date.now();
    for (const [id, inv] of invites) if (now - inv.createdAt > INVITE_MS || !roomInfo(inv.roomCode)) invites.delete(id);
    const unread = new Map((q.unread.all(me) as { from_id: string; n: number }[]).map((r) => [r.from_id, r.n]));
    const mine = personOf(me);
    const out: SocialState = { friendCode: codeOf(me), ...(mine?.tag ? { handle: `${mine.name}#${mine.tag}` } : {}), friends: [], incoming: [], outgoing: [], blocked: [], invites: [] };
    for (const f of q.friendships.all(me, me) as { a: string; b: string; status: string; requested_by: string }[]) {
      const other = f.a === me ? f.b : f.a;
      const p = personOf(other);
      if (!p) continue;
      if (f.status === "accepted") {
        const seen = presence.get(other);
        const online = seen && now - seen.at < ONLINE_MS;
        out.friends.push({
          ...p,
          status: !online ? "offline" : seen.activity === "bot" || seen.activity === "room" ? "playing" : "online",
          lastSeen: seen?.at ?? null,
          unread: unread.get(other) ?? 0,
          ...(() => {
            const inv = [...invites.values()].find((i) => i.to === me && i.from.id === other);
            return inv ? { invite: { id: inv.id, roomCode: inv.roomCode, ...(inv.modeName ? { modeName: inv.modeName } : {}) } } : {};
          })(),
        });
      } else if (f.requested_by === me) out.outgoing.push(p);
      else out.incoming.push(p);
    }
    for (const r of q.blockedBy.all(me) as { blocked: string }[]) {
      const p = personOf(r.blocked);
      if (p) out.blocked.push(p);
    }
    out.friends.sort((x, y) => (x.status === "offline" ? 1 : 0) - (y.status === "offline" ? 1 : 0) || x.name.localeCompare(y.name));
    out.botInvites = botInvites(me);
    out.invites = [...invites.values()].filter((i) => i.to === me && !blocked(me, i.from.id)).map(({ to: _to, ...i }) => i);
    return out;
  };

  const target = (me: string, id: string) => {
    if (id === me) return null;
    return personOf(id) ?? null;
  };
  const err = (status: number, error: string) => Object.assign(new Error(error), { statusCode: status });

  /** Called every few seconds by an open app: presence, and everything new in one answer */
  app.post("/api/social/ping", { preHandler: requireUser, config: { rateLimit: { max: 60, timeWindow: "1 minute" } } }, async (request) => {
    const me = userIdOf(request);
    const activity = (request.body as { activity?: string } | null)?.activity;
    presence.set(me, { at: Date.now(), activity: (["home", "bot", "room", "analysis"] as const).find((a) => a === activity) ?? "home" });
    return stateOf(me);
  });

  // ------------------------------------------------------------------ Friends
  app.post("/api/friends", { preHandler: requireUser, config: { rateLimit: { max: 20, timeWindow: "10 minutes" } } }, async (request) => {
    const me = userIdOf(request);
    const raw = clean((request.body as { code?: unknown } | null)?.code, 40);
    // "Garix#4821", or the older friend code "ABCD-EFGH"
    const handle = parseHandle(raw);
    const code = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
    const other = handle ? accounts.byHandle(handle.name, handle.tag) : (q.byCode.get(code) as { user_id: string } | undefined)?.user_id;
    if (!other) throw err(404, handle ? `Personne ne s'appelle ${handle.name}#${handle.tag}. Vérifie le pseudo et le numéro.` : "Aucun joueur avec ce code ami.");
    if (other === me) throw err(400, "C'est toi !");
    if (blocked(me, other)) throw err(403, "Impossible d'ajouter ce joueur.");
    const [a, b] = pair(me, other);
    const existing = q.friendship.get(a, b) as { status: string; requested_by: string } | undefined;
    if (existing?.status === "accepted") throw err(409, "Vous êtes déjà amis.");
    if (existing && existing.requested_by !== me) q.accept.run(a, b); // they had asked first: done
    else if (!existing) {
      if ((q.friendships.all(me, me) as unknown[]).length >= MAX_FRIENDS) throw err(400, "Trop d'amis et de demandes en cours.");
      q.request.run(a, b, me, Date.now());
    }
    return stateOf(me);
  });

  /** The last finished games of a save, reduced to what a profile page shows */
  const sharedGames = (all: Array<Record<string, unknown>>): SharedGame[] => {
    const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : undefined);
    const modes = ["bot", "multiplayer", "chesscom", "imported"] as const;
    return all
      .filter((g) => !g.inProgress && typeof g.pgn === "string" && g.pgn.length < 30_000 && modes.includes(g.mode as (typeof modes)[number]))
      .sort((a, b) => Number(b.timestamp ?? 0) - Number(a.timestamp ?? 0))
      .slice(0, 30)
      .map((g) => {
        const acc = g.accuracy as { white?: unknown; black?: unknown } | undefined;
        const bot = g.bot as { elo?: unknown; playstyle?: unknown; look?: unknown } | undefined;
        const look = BotLookSchema.safeParse(bot?.look);
        const result = (["win", "loss", "draw"] as const).find((r) => r === g.playerResult);
        const color = (["white", "black"] as const).find((c) => c === g.playerColor);
        const out: SharedGame = {
          id: str(g.id, 80) ?? "",
          mode: g.mode as SharedGame["mode"],
          ...(typeof g.timestamp === "number" ? { timestamp: g.timestamp } : {}),
          playedAt: str(g.playedAt, 40) ?? "",
          whiteName: str(g.whiteName, 80) ?? "?",
          blackName: str(g.blackName, 80) ?? "?",
          resultLabel: str(g.resultLabel, 40) ?? "",
          ...(result ? { playerResult: result } : {}),
          ...(color ? { playerColor: color } : {}),
          ...(str(g.openingName, 120) ? { openingName: str(g.openingName, 120) } : {}),
          ...(acc && typeof acc.white === "number" && typeof acc.black === "number" ? { accuracy: { white: acc.white, black: acc.black } } : {}),
          ...(typeof g.rated === "boolean" ? { rated: g.rated } : {}),
          ...(bot && typeof bot.elo === "number" && typeof bot.playstyle === "string" ? { bot: { elo: bot.elo, playstyle: bot.playstyle.slice(0, 20), ...(look.success ? { look: look.data } : {}) } } : {}),
          pgn: g.pgn as string,
        };
        return out;
      })
      .filter((g) => g.id);
  };

  /** A player's puzzle figures (table made by puzzles.ts), or null before their first puzzle */
  const puzzleStatsOf = (id: string): PuzzleStats | null => {
    try {
      const r = db.prepare("SELECT * FROM user_puzzle_stats WHERE user_id = ?").get(id) as
        | { rating: number; games: number; solved: number; failed: number; daily_streak: number; daily_best: number; last_daily: string | null; storm_best: number; survival_best: number }
        | undefined;
      if (!r || r.solved + r.failed === 0) return null;
      return {
        rating: Math.round(r.rating), games: r.games, solved: r.solved, failed: r.failed,
        dailyStreak: r.last_daily === parisDate() || r.last_daily === previousDay(parisDate()) ? r.daily_streak : 0,
        dailyBest: r.daily_best, lastDaily: r.last_daily, stormBest: r.storm_best, survivalBest: r.survival_best,
      };
    } catch {
      return null;
    }
  };

  // A friend's public profile, built from their account save (same fields as in a room)
  app.get<{ Params: { id: string } }>("/api/friends/:id/profile", { preHandler: requireUser }, async (request, reply) => {
    const me = userIdOf(request);
    const id = request.params.id;
    if (id !== me && (!areFriends(me, id) || blocked(me, id))) return reply.status(403).send({ error: "Profil réservé à tes amis." });
    const person = personOf(id);
    if (!person) return reply.status(404).send({ error: "Joueur introuvable." });
    let save: Save = {};
    try {
      const row = db.prepare("SELECT data FROM user_data WHERE user_id = ?").get(id) as { data: string } | undefined;
      if (row) save = JSON.parse(row.data) as typeof save;
    } catch {
      // no save yet
    }
    const st = save.settings ?? {};
    const all = Array.isArray(save.games) ? save.games.filter((g) => g && typeof g === "object") : [];
    const done = all.filter((g) => g.playerResult && !g.inProgress && g.mode !== "chesscom");
    const count = (r: string) => done.filter((g) => g.playerResult === r).length;
    const text = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");
    const cc = st.shareChessCom && st.chesscom && typeof st.chesscom === "object" ? (st.chesscom as { username?: string; ratings?: Record<string, number> }) : null;
    return reply.header("Cache-Control", "no-store").send({
      name: person.name,
      ...(person.tag ? { tag: person.tag } : {}),
      profile: {
        avatar: person.avatar,
        color: person.color,
        ...(person.photo ? { photo: person.photo } : {}),
        ...(person.title ? { title: person.title } : {}),
        bio: text(st.bio, 160),
        favoriteOpening: text(st.favoriteOpening, 60),
        stats: { games: done.length, wins: count("win"), draws: count("draw"), losses: count("loss") },
        ...(cc?.username ? { chesscom: { username: text(cc.username, 40), ...(cc.ratings ?? {}) } } : {}),
      },
      insights: profileInsights(all as unknown as ProfileGameLike[]),
      ...(st.shareGames === false ? { gamesHidden: true } : { games: sharedGames(all) }),
      ...(puzzleStatsOf(id) ? { puzzles: puzzleStatsOf(id)! } : {}),
      ...(storySummary(save) ? { story: storySummary(save)! } : {}),
    } satisfies FriendProfileResponse);
  });

  app.post<{ Params: { id: string } }>("/api/friends/:id/accept", { preHandler: requireUser }, async (request) => {
    const me = userIdOf(request);
    const [a, b] = pair(me, request.params.id);
    const f = q.friendship.get(a, b) as { status: string; requested_by: string } | undefined;
    if (!f || f.status !== "pending" || f.requested_by === me) throw err(404, "Demande introuvable.");
    q.accept.run(a, b);
    return stateOf(me);
  });

  /** Removes a friend, declines or cancels a request */
  app.delete<{ Params: { id: string } }>("/api/friends/:id", { preHandler: requireUser }, async (request) => {
    const me = userIdOf(request);
    const [a, b] = pair(me, request.params.id);
    q.unfriend.run(a, b);
    return stateOf(me);
  });

  app.post<{ Params: { id: string } }>("/api/blocks/:id", { preHandler: requireUser }, async (request) => {
    const me = userIdOf(request);
    if (!target(me, request.params.id)) throw err(404, "Joueur introuvable.");
    const [a, b] = pair(me, request.params.id);
    db.transaction(() => {
      q.unfriend.run(a, b);
      q.block.run(me, request.params.id, Date.now());
    })();
    for (const [id, inv] of invites) if (inv.from.id === request.params.id && inv.to === me) invites.delete(id);
    return stateOf(me);
  });

  app.delete<{ Params: { id: string } }>("/api/blocks/:id", { preHandler: requireUser }, async (request) => {
    const me = userIdOf(request);
    q.unblock.run(me, request.params.id);
    return stateOf(me);
  });

  // ------------------------------------------------------------------ Messages
  app.get<{ Params: { id: string }; Querystring: { after?: string } }>("/api/messages/:id", { preHandler: requireUser }, async (request) => {
    const me = userIdOf(request);
    const other = request.params.id;
    if (!areFriends(me, other)) throw err(403, "Vous n'êtes pas amis.");
    const after = Number(request.query.after ?? 0) || 0;
    const rows = q.conversation.all(me, other, other, me, after) as {
      id: number;
      from_id: string;
      body: string;
      created_at: number;
      read_at: number | null;
      room_code: string | null;
      mode_name: string | null;
    }[];
    q.markRead.run(Date.now(), me, other);
    const now = Date.now();
    return rows.reverse().map((m): ChatMessage => {
      const base = { id: m.id, mine: m.from_id === me, text: m.body, at: m.created_at, read: m.read_at !== null };
      if (!m.room_code) return base;
      // Still valid: the same invite is pending (to the receiver) and the room still waits
      const live = [...invites.values()].find(
        (i) => i.from.id === m.from_id && i.to === (m.from_id === me ? other : me) && i.roomCode === m.room_code && now - i.createdAt <= INVITE_MS,
      );
      const valid = Boolean(live && roomInfo(m.room_code));
      return {
        ...base,
        invite: {
          roomCode: m.room_code,
          ...(m.mode_name ? { modeName: m.mode_name } : {}),
          valid,
          ...(valid && m.from_id !== me ? { inviteId: live!.id } : {}),
        },
      };
    });
  });

  app.post<{ Params: { id: string } }>(
    "/api/messages/:id",
    { preHandler: requireUser, bodyLimit: 4096, config: { rateLimit: { max: 30, timeWindow: "1 minute" } } },
    async (request) => {
      const me = userIdOf(request);
      const other = request.params.id;
      if (!areFriends(me, other) || blocked(me, other)) throw err(403, "Tu ne peux écrire qu'à tes amis.");
      const text = clean((request.body as { text?: unknown } | null)?.text, MESSAGE_MAX);
      if (!text) throw err(400, "Message vide.");
      const r = q.send.run(me, other, text, Date.now());
      return { id: Number(r.lastInsertRowid) };
    },
  );

  app.post<{ Params: { id: string } }>("/api/messages/:id/report", { preHandler: requireUser }, async (request) => {
    const me = userIdOf(request);
    const m = q.message.get(Number(request.params.id)) as { id: number; from_id: string; to_id: string; body: string } | undefined;
    if (!m || m.to_id !== me) throw err(404, "Message introuvable.");
    q.report.run(m.id);
    onReport(`message ${m.id} de ${personOf(m.from_id)?.name ?? "?"} à ${personOf(me)?.name ?? "?"} : ${m.body}`.slice(0, 300));
    return { ok: true };
  });

  // ------------------------------------------------------------------ Invites
  app.post("/api/invites", { preHandler: requireUser, config: { rateLimit: { max: 30, timeWindow: "10 minutes" } } }, async (request) => {
    const me = userIdOf(request);
    const body = (request.body ?? {}) as { friendId?: string; roomCode?: string };
    if (typeof body.friendId !== "string" || !areFriends(me, body.friendId) || blocked(me, body.friendId)) {
      throw err(403, "Tu ne peux inviter que tes amis.");
    }
    const room = roomInfo(String(body.roomCode ?? ""));
    if (!room) throw err(404, "Cette salle n'attend plus personne.");
    const from = personOf(me)!;
    for (const [id, inv] of invites) if (inv.from.id === me && inv.to === body.friendId) invites.delete(id);
    const id = randomBytes(9).toString("base64url");
    invites.set(id, { id, from, to: body.friendId, roomCode: room.roomCode, modeName: room.modeName, createdAt: Date.now() });
    // Kept in the conversation too: the history of invites, and a way to answer later
    q.sendInvite.run(me, body.friendId, "Invitation à jouer", Date.now(), room.roomCode, room.modeName ?? null);
    return { id };
  });

  /** Accepting is joining the room; both remove the invite */
  app.delete<{ Params: { id: string } }>("/api/invites/:id", { preHandler: requireUser }, async (request) => {
    const me = userIdOf(request);
    const inv = invites.get(request.params.id);
    if (inv && inv.to === me) invites.delete(inv.id);
    return { ok: true };
  });

  return {
    areFriends: (a, b) => areFriends(a, b) && !blocked(a, b),
    friendsOf: (me) =>
      (q.friendships.all(me, me) as { a: string; b: string; status: string }[])
        .filter((f) => f.status === "accepted")
        .map((f) => (f.a === me ? f.b : f.a))
        .filter((f) => !blocked(me, f)),
  };
}
