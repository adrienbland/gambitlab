import type {
  BatchScanResponse,
  BotConfig,
  BotMoveResponse,
  ChessComProfileResponse,
  EngineAnalyzeResponse,
  GameReviewResponse,
} from "@gambitlab/protocol";
import { analyzePosition, chooseBotMove, runFullGameReview } from "@gambitlab/chess-core";
import { authed } from "./account";
import { apiFetch } from "./identity";
import { isDesktop, localAnalyze } from "./native";

/** Desktop: the PC's own Stockfish first (works offline), the server only if it fails. */
async function localFirst<T>(local: () => Promise<T>, remote: () => Promise<T>): Promise<T> {
  if (!isDesktop) return remote();
  try {
    return await local();
  } catch (err) {
    console.error("Stockfish local indisponible", err);
    return remote();
  }
}

export async function fetchEngineAnalysis(
  serverUrl: string,
  fen: string,
  movesSan: string[],
  depth = 13,
  multipv = 3,
  signal?: AbortSignal,
): Promise<EngineAnalyzeResponse> {
  return localFirst(() => analyzePosition(localAnalyze, { fen, depth, multipv, movesSan }), async () => {
    const base = serverUrl.replace(/\/$/, "");
    const res = await apiFetch(`${base}/api/engine/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fen, depth, multipv, movesSan }),
      signal,
    });
    if (!res.ok) {
      throw new Error(`Erreur moteur Stockfish (${res.status})`);
    }
    return (await res.json()) as EngineAnalyzeResponse;
  });
}

export async function fetchFullGameReview(
  serverUrl: string,
  pgn: string,
): Promise<GameReviewResponse> {
  return localFirst(() => runFullGameReview(localAnalyze, pgn), async () => {
    const base = serverUrl.replace(/\/$/, "");
    const res = await apiFetch(`${base}/api/engine/game-review`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pgn }),
    });
    const data = (await res.json()) as GameReviewResponse & { error?: string };
    if (!res.ok || data.error) {
      throw new Error(data.error ?? `Erreur Game Review (${res.status})`);
    }
    return data;
  });
}

export async function fetchBotMove(
  serverUrl: string,
  fen: string,
  movesSan: string[],
  bot: BotConfig,
): Promise<BotMoveResponse> {
  // A bot made by a player: its brain stays on the server, which checks who may play it
  if (bot.made) return authed<BotMoveResponse>(serverUrl, "/api/engine/bot-move", { method: "POST", body: JSON.stringify({ fen, movesSan, bot }) });
  // Maia runs on the server only
  const run = bot.engine === "maia1" ? (_l: unknown, remote: () => Promise<BotMoveResponse>) => remote() : localFirst;
  return run(() => chooseBotMove(localAnalyze, { fen, movesSan, bot }), async () => {
    const base = serverUrl.replace(/\/$/, "");
    const ask = () =>
      apiFetch(`${base}/api/engine/bot-move`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fen, movesSan, bot }),
      });
    let res = await ask();
    // The server restarts a stuck engine: one more try usually works
    if (res.status >= 500) res = await ask();
    if (!res.ok) {
      throw new Error(`Erreur calcul Bot (${res.status})`);
    }
    return (await res.json()) as BotMoveResponse;
  });
}

export async function fetchChessComProfile(
  serverUrl: string,
  username: string,
  limit = 20,
): Promise<ChessComProfileResponse> {
  const base = serverUrl.replace(/\/$/, "");
  const clean = encodeURIComponent(username.trim());
  const res = await apiFetch(`${base}/api/chesscom/profile/${clean}?limit=${limit}`);
  const data = (await res.json()) as ChessComProfileResponse & { error?: string };
  if (!res.ok || data.error) {
    throw new Error(data.error ?? `Profil Chess.com "${username}" introuvable.`);
  }
  return data;
}

export async function runChessComBatchScan(
  serverUrl: string,
  username: string,
  maxGames = 25,
): Promise<BatchScanResponse> {
  const base = serverUrl.replace(/\/$/, "");
  const res = await apiFetch(`${base}/api/chesscom/scan`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: username.trim(), maxGames }),
  });
  const data = (await res.json()) as BatchScanResponse & { error?: string };
  if (!res.ok || data.error) {
    throw new Error(data.error ?? `Échec du scan des parties Chess.com.`);
  }
  return data;
}
