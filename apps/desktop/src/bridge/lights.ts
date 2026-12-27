import { useEffect, useRef, useState } from "react";
import { authed } from "./account";
import type { PlayerResult } from "./storage";

/**
 * The game on the keyboard (see apps/server/src/lights.ts). The letters are the board, two rows of
 * squares per row of keys; the function keys are the player's time; the space bar says whose turn it
 * is; a wave starts from where a piece lands. Keys are KeyboardEvent.code, whatever their letter.
 */
export interface LitGame {
  /** Another game: nothing to compare with the last one */
  id: string;
  mine: "white" | "black";
  fen: string;
  sans: string[];
  /** Last move */
  uci?: string;
  /** Share of the player's time left, 0 to 1; null without a clock */
  time: () => number | null;
  result: PlayerResult | null;
}
export type Picture = { base: string; keys: Record<string, string> };
export type Effect = { flash: { color: string; ms: number } } | { wave: { color: string; ms: number; from?: string } };

/** For lamps: saturated colours, or they all look white */
const C = { ivory: "#ffd9a0", dark: "#401000", ember: "#ff5000", gold: "#ffa800", sage: "#00ff50", crimson: "#ff0018", blue: "#0050ff" };
const ROWS = ["Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8", "KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI", "KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK", "KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma"].map((r) => r.split(" "));
const TIME = Array.from({ length: 12 }, (_, i) => `F${i + 1}`);
const dim = (hex: string, k: number) => `#${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("")}`;

/** The key where a square lies, seen from the player's side */
export function keyOf(square: string, mine: LitGame["mine"]): string {
  const file = square.charCodeAt(0) - 97;
  const rank = Number(square[1]) - 1;
  const [x, y] = mine === "white" ? [file, 7 - rank] : [7 - file, rank];
  return ROWS[y >> 1]![x]!;
}
/** The square of the king of the side to move */
function kingToMove(fen: string): string | null {
  const [board, turn] = fen.split(" ");
  const king = turn === "w" ? "K" : "k";
  for (const [i, row] of board!.split("/").entries()) {
    const x = row.replace(/\d/g, (n) => ".".repeat(Number(n))).indexOf(king);
    if (x >= 0) return `${"abcdefgh"[x]}${8 - i}`;
  }
  return null;
}

export function pictureOf(g: LitGame): Picture {
  const keys: Record<string, string> = {};
  ROWS.forEach((row, r) => row.forEach((k, c) => (keys[k] = (r + c) % 2 ? C.dark : dim(C.ivory, 0.3))));
  if (g.uci) keys[keyOf(g.uci.slice(2, 4), g.mine)] = C.gold;
  const king = /[+#]$/.test(g.sans.at(-1) ?? "") ? kingToMove(g.fen) : null;
  if (king) keys[keyOf(king, g.mine)] = C.crimson;
  const time = g.time();
  if (time !== null) {
    const colour = time < 0.1 ? C.crimson : time < 0.3 ? C.ember : C.ivory;
    const full = Math.ceil(Math.min(1, Math.max(0, time)) * TIME.length);
    TIME.forEach((k, i) => (keys[k] = i < full ? colour : "#000000"));
  }
  const myTurn = !g.result && (g.fen.split(" ")[1] === "w") === (g.mine === "white");
  keys.Space = myTurn ? C.sage : "#000000";
  return { base: "#000000", keys };
}

/** What just happened */
export function effectsOf(before: LitGame | null, now: LitGame): Effect[] {
  if (before?.id !== now.id) return now.result ? [] : [{ wave: { color: C.ivory, ms: 900 } }];
  const wave = (color: string, ms: number, from?: string): Effect => ({ wave: { color, ms, ...(from ? { from } : {}) } });
  const out: Effect[] = [];
  const san = now.sans.at(-1) ?? "";
  if (now.sans.length > before.sans.length && now.uci) {
    const from = keyOf(now.uci.slice(2, 4), now.mine);
    const theirs = (now.fen.split(" ")[1] === "w") === (now.mine === "white");
    if (san.endsWith("+")) out.push({ flash: { color: C.crimson, ms: 350 } });
    // The player's own quiet moves need no telling
    else if (san.includes("x")) out.push(wave(theirs ? C.ember : C.sage, 600, from));
    else if (theirs) out.push(wave(C.ivory, 600, from));
  }
  if (now.result && !before.result)
    out.push(
      ...(now.result === "win" ? [wave(C.gold, 900), wave(C.sage, 900), wave(C.gold, 1200)] : now.result === "loss" ? [{ flash: { color: C.crimson, ms: 700 } }, wave(C.crimson, 1500)] : [wave(C.blue, 1200)]),
    );
  return out;
}

/** Said again before the keyboard forgets it */
const REPEAT_MS = 120_000;
/** Nobody to light: asked again now and then only */
const REST_MS = 60_000;
/** A finished game stays that long */
const END_MS = 8000;

/** Draws the game being played on the keyboard, for whoever has one linked; null: no game */
export function useKeyboardLights(serverUrl: string, account: string | null, game: LitGame | null): void {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(false);
    if (!account) return;
    let gone = false;
    authed<{ on: boolean }>(serverUrl, "/api/lights").then((r) => !gone && setOn(r.on), () => {});
    return () => void (gone = true);
  }, [serverUrl, account]);

  const state = useRef({ last: null as LitGame | null, sent: "", at: 0, endAt: 0, restUntil: 0, busy: false, effects: [] as Effect[] });
  const latest = useRef(game);
  latest.current = game;
  const push = useRef<() => void>(() => {});
  push.current = () => {
    const s = state.current;
    const g = s.endAt && Date.now() > s.endAt ? null : latest.current;
    if (!on || s.busy || (Date.now() < s.restUntil && g)) return;
    const picture = g && pictureOf(g);
    const text = JSON.stringify(picture);
    const effects = s.effects.splice(0).slice(-4);
    if (!effects.length && (g ? text === s.sent && Date.now() - s.at < REPEAT_MS : !s.sent)) return;
    s.busy = true;
    s.sent = g ? text : "";
    s.at = Date.now();
    void authed<{ lit: boolean }>(serverUrl, "/api/lights", { method: "POST", body: JSON.stringify({ picture, effects }) })
      .then((r) => void (s.restUntil = r.lit ? 0 : Date.now() + REST_MS), () => void (s.restUntil = Date.now() + REST_MS))
      .finally(() => {
        s.busy = false;
        push.current();
      });
  };

  const moment = game && `${game.id}:${game.sans.length}:${game.fen}:${game.result}`;
  useEffect(() => {
    if (!on) return;
    const s = state.current;
    const g = latest.current;
    if (g && Date.now() >= s.restUntil) s.effects.push(...effectsOf(s.last, g));
    s.endAt = g?.result ? Date.now() + (s.last?.id === g.id ? END_MS : -1) : 0;
    s.last = g;
    push.current();
  }, [on, moment]);
  // The clock runs between two moves; and the keyboard is given back when the page goes
  const playing = !!game;
  useEffect(() => {
    if (!on || !playing) return;
    const timer = setInterval(() => push.current(), 1000);
    const leave = () => void authed(serverUrl, "/api/lights", { method: "POST", body: JSON.stringify({ picture: null }), keepalive: true }).catch(() => {});
    window.addEventListener("pagehide", leave);
    return () => {
      clearInterval(timer);
      window.removeEventListener("pagehide", leave);
    };
  }, [on, playing, serverUrl]);
}
