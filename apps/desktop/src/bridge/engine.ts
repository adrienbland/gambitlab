import type {
  BatchScanResponse,
  BotConfig,
  BotMoveResponse,
  ChessComProfileResponse,
  EngineAnalyzeResponse,
  GameReviewResponse,
} from "@gambitlab/protocol";

export async function fetchEngineAnalysis(
  serverUrl: string,
  fen: string,
  movesSan: string[],
  depth = 13,
  multipv = 3,
  signal?: AbortSignal,
): Promise<EngineAnalyzeResponse> {
  const base = serverUrl.replace(/\/$/, "");
  const res = await fetch(`${base}/api/engine/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fen, depth, multipv, movesSan }),
    signal,
  });
  if (!res.ok) {
    throw new Error(`Erreur moteur Stockfish (${res.status})`);
  }
  return (await res.json()) as EngineAnalyzeResponse;
}

export async function fetchFullGameReview(
  serverUrl: string,
  pgn: string,
): Promise<GameReviewResponse> {
  const base = serverUrl.replace(/\/$/, "");
  const res = await fetch(`${base}/api/engine/game-review`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pgn }),
  });
  const data = (await res.json()) as GameReviewResponse & { error?: string };
  if (!res.ok || data.error) {
    throw new Error(data.error ?? `Erreur Game Review (${res.status})`);
  }
  return data;
}

export async function fetchBotMove(
  serverUrl: string,
  fen: string,
  movesSan: string[],
  bot: BotConfig,
): Promise<BotMoveResponse> {
  const base = serverUrl.replace(/\/$/, "");
  const res = await fetch(`${base}/api/engine/bot-move`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fen, movesSan, bot }),
  });
  if (!res.ok) {
    throw new Error(`Erreur calcul Bot (${res.status})`);
  }
  return (await res.json()) as BotMoveResponse;
}

export async function fetchChessComProfile(
  serverUrl: string,
  username: string,
  limit = 20,
): Promise<ChessComProfileResponse> {
  const base = serverUrl.replace(/\/$/, "");
  const clean = encodeURIComponent(username.trim());
  const res = await fetch(`${base}/api/chesscom/profile/${clean}?limit=${limit}`);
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
  const res = await fetch(`${base}/api/chesscom/scan`, {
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
