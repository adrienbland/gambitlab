import type {
  BotConfig,
  BotMoveResponse,
  EngineAnalyzeResponse,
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

export interface ChessComImportedGame {
  url: string;
  white: string;
  black: string;
  whiteRating: number;
  blackRating: number;
  timeClass: string;
  endTime: number;
  pgn: string;
}

/**
 * Fetches the latest games of any Chess.com player via Chess.com's official keyless public API.
 */
export async function fetchRecentChessComGames(
  username: string,
  limit = 10,
): Promise<ChessComImportedGame[]> {
  const cleanUser = encodeURIComponent(username.trim().toLowerCase());
  if (!cleanUser) throw new Error("Entre un pseudo Chess.com valide.");

  const archRes = await fetch(`https://api.chess.com/pub/player/${cleanUser}/games/archives`);
  if (!archRes.ok) {
    throw new Error(`Joueur Chess.com "${username}" introuvable.`);
  }
  const archData = (await archRes.json()) as { archives?: string[] };
  const archives = archData.archives ?? [];
  if (archives.length === 0) return [];

  const latestArchiveUrl = archives[archives.length - 1]!;
  const gamesRes = await fetch(latestArchiveUrl);
  if (!gamesRes.ok) throw new Error("Impossible de récupérer l'archive mensuelle Chess.com.");

  const gamesData = (await gamesRes.json()) as {
    games?: Array<{
      url: string;
      pgn?: string;
      time_class?: string;
      end_time?: number;
      white?: { username: string; rating: number };
      black?: { username: string; rating: number };
    }>;
  };

  const valid = (gamesData.games ?? [])
    .filter((g) => Boolean(g.pgn))
    .reverse()
    .slice(0, limit)
    .map((g) => ({
      url: g.url,
      white: g.white?.username ?? "Blancs",
      black: g.black?.username ?? "Noirs",
      whiteRating: g.white?.rating ?? 0,
      blackRating: g.black?.rating ?? 0,
      timeClass: g.time_class ?? "chess",
      endTime: g.end_time ?? 0,
      pgn: g.pgn!,
    }));

  return valid;
}
