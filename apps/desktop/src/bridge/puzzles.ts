import type {
  DailyBoardEntry,
  DailyPuzzles,
  PuzzleData,
  PuzzleMode,
  PuzzleResultResponse,
  PuzzleStats,
  PuzzleTheme,
} from "@gambitlab/protocol";
import { authed } from "./account";

/** Puzzles: same routes as the server (apps/server/src/puzzles.ts), signed in only. */
const post = <T>(url: string, path: string, body: unknown) => authed<T>(url, path, { method: "POST", body: JSON.stringify(body) });

export const fetchPuzzleStats = (url: string) => authed<PuzzleStats>(url, "/api/puzzles/me");
export const fetchPuzzleThemes = (url: string) => authed<PuzzleTheme[]>(url, "/api/puzzles/themes");
export const fetchDailyPuzzles = (url: string) => authed<DailyPuzzles>(url, "/api/puzzles/daily");
export const fetchDailyBoard = (url: string) => authed<DailyBoardEntry[]>(url, "/api/puzzles/daily/friends");
export const fetchNextPuzzle = (url: string, theme?: string) =>
  authed<PuzzleData>(url, `/api/puzzles/next${theme ? `?theme=${encodeURIComponent(theme)}` : ""}`);
export const fetchPuzzleSeries = (url: string) => authed<PuzzleData[]>(url, "/api/puzzles/series");
export const sendPuzzleResult = (url: string, id: string, body: { mode: PuzzleMode; success: boolean; hint?: boolean; dailyIndex?: number }) =>
  post<PuzzleResultResponse>(url, `/api/puzzles/${encodeURIComponent(id)}/result`, body);
export const sendSeriesScore = (url: string, mode: "storm" | "survival", score: number) =>
  post<PuzzleStats>(url, "/api/puzzles/series/result", { mode, score });
