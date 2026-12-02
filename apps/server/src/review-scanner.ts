import {
  buildFrenchMoveComment,
  classifyWinPercentDrop,
  computeMoveAccuracy,
  cpToWinPercent,
  describeMove,
  detectOpening,
  extractPgnClockSeconds,
  GameTree,
  parsePgnHeaders,
} from "@gambitlab/chess-core";
import type {
  BatchScanResponse,
  ChessComGameSummary,
  ChessComProfileResponse,
  CriticalBlunderPuzzle,
  GameReviewResponse,
  MoveClassification,
  OpeningDiagnosticStat,
  ReviewedPly,
  SideReviewSummary,
} from "@gambitlab/protocol";
import type { StockfishPool } from "./stockfish.js";

const CHESSCOM_HEADERS = {
  "User-Agent": "chess-study-client/0.3",
  Accept: "application/json",
};

function emptySummary(): SideReviewSummary {
  return { accuracy: 100, best: 0, good: 0, inaccuracy: 0, mistake: 0, blunder: 0 };
}

export async function runFullGameReview(
  stockfish: StockfishPool,
  pgn: string,
): Promise<GameReviewResponse> {
  const headers = parsePgnHeaders(pgn);
  const tree = new GameTree();
  tree.loadPgnMoves(pgn);
  const mainline = tree.getMainlineNodes().slice(0, 140);
  const movesSan = mainline.map((n) => n.san).filter((s): s is string => Boolean(s));
  const opening = detectOpening(movesSan);

  if (mainline.length === 0) {
    return {
      headers,
      opening: null,
      whiteSummary: emptySummary(),
      blackSummary: emptySummary(),
      plies: [],
    };
  }

  // Evaluate root + each ply sequentially at fast depth 9 (~10-15ms/pos on AVX2)
  const fens = [tree.root.fen, ...mainline.map((n) => n.fen)];
  const evals: Array<{
    evalCpWhite: number;
    mateWhite: number | null;
    bestSan: string;
    bestUci: string;
  }> = [];

  for (const fen of fens) {
    const res = await stockfish.analyze(fen, 8, 1);
    const top = res.lines[0];
    evals.push({
      evalCpWhite: top?.evalCpWhite ?? 0,
      mateWhite: top?.mateWhite ?? null,
      bestSan: top?.bestSan ?? "",
      bestUci: top?.bestUci ?? "",
    });
  }

  const plies: ReviewedPly[] = [];
  const whiteAccs: number[] = [];
  const blackAccs: number[] = [];
  const whiteSum = emptySummary();
  const blackSum = emptySummary();

  for (let i = 0; i < mainline.length; i++) {
    const node = mainline[i]!;
    const mover: "white" | "black" = fens[i]!.split(" ")[1] === "b" ? "black" : "white";
    const before = evals[i]!;
    const after = evals[i + 1]!;

    // If checkmate was delivered on this ply, force decisive score
    const checkmated = node.san?.includes("#") ?? false;
    const afterCpWhite = checkmated
      ? mover === "white"
        ? 10000
        : -10000
      : after.evalCpWhite;
    const afterMateWhite = checkmated ? (mover === "white" ? 0 : 0) : after.mateWhite;

    const winBeforeWhite = cpToWinPercent(before.evalCpWhite);
    const winAfterWhite = cpToWinPercent(afterCpWhite);

    const winBeforeMover = mover === "white" ? winBeforeWhite : 100 - winBeforeWhite;
    const winAfterMover = mover === "white" ? winAfterWhite : 100 - winAfterWhite;

    const playedEngineBest = node.uci === before.bestUci || node.san === before.bestSan;
    const classification: MoveClassification = playedEngineBest
      ? "best"
      : classifyWinPercentDrop(winBeforeMover, winAfterMover);

    const accuracy = playedEngineBest ? 100 : computeMoveAccuracy(winBeforeMover, winAfterMover);
    const targetSum = mover === "white" ? whiteSum : blackSum;
    if (mover === "white") whiteAccs.push(accuracy);
    else blackAccs.push(accuracy);

    if (classification === "best" || classification === "great" || classification === "brilliant") {
      targetSum.best++;
    } else if (classification === "good") {
      targetSum.good++;
    } else if (classification === "inaccuracy") {
      targetSum.inaccuracy++;
    } else if (classification === "mistake") {
      targetSum.mistake++;
    } else {
      targetSum.blunder++;
    }

    const bestSan = before.bestSan || node.san!;
    const bestUci = before.bestUci || node.uci!;
    const bestText = describeMove(fens[i]!, bestUci);
    const commentFr = buildFrenchMoveComment({
      classification,
      isEngineBest: playedEngineBest,
      bestText,
      evalBeforeWhiteCp: before.evalCpWhite,
      mateBefore: before.mateWhite,
      evalAfterWhiteCp: afterCpWhite,
      mateAfter: afterMateWhite,
    });

    plies.push({
      ply: node.ply,
      mover,
      san: node.san!,
      uci: node.uci!,
      fenBefore: fens[i]!,
      fenAfter: node.fen,
      evalCpWhite: afterCpWhite,
      mateWhite: afterMateWhite,
      winPercentWhite: winAfterWhite,
      accuracy,
      classification,
      bestSan,
      bestUci,
      playedText: describeMove(fens[i]!, node.uci!),
      bestText,
      commentFr,
    });
  }

  const avg = (arr: number[]) =>
    arr.length === 0 ? 100 : Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 10) / 10;

  whiteSum.accuracy = avg(whiteAccs);
  blackSum.accuracy = avg(blackAccs);

  return {
    headers,
    opening,
    whiteSummary: whiteSum,
    blackSummary: blackSum,
    plies,
  };
}

export async function fetchChessComProfileAndGames(
  rawUsername: string,
  maxGames = 30,
): Promise<ChessComProfileResponse> {
  const clean = encodeURIComponent(rawUsername.trim().toLowerCase());
  if (!clean) throw new Error("Pseudo Chess.com vide.");

  const [profileRes, statsRes, archivesRes] = await Promise.all([
    fetch(`https://api.chess.com/pub/player/${clean}`, { headers: CHESSCOM_HEADERS }),
    fetch(`https://api.chess.com/pub/player/${clean}/stats`, { headers: CHESSCOM_HEADERS }),
    fetch(`https://api.chess.com/pub/player/${clean}/games/archives`, {
      headers: CHESSCOM_HEADERS,
    }),
  ]);

  if (!profileRes.ok) {
    throw new Error(`Profil Chess.com "${rawUsername}" introuvable (${profileRes.status}).`);
  }

  const profileJson = (await profileRes.json()) as {
    username?: string;
    avatar?: string;
    title?: string;
    country?: string;
  };
  const statsJson = statsRes.ok
    ? ((await statsRes.json()) as {
        chess_bullet?: { last?: { rating?: number } };
        chess_blitz?: { last?: { rating?: number } };
        chess_rapid?: { last?: { rating?: number } };
      })
    : {};
  const archivesJson = archivesRes.ok
    ? ((await archivesRes.json()) as { archives?: string[] })
    : { archives: [] };

  const archives = [...(archivesJson.archives ?? [])].reverse().slice(0, 3);
  const collected: ChessComGameSummary[] = [];
  const lowerTarget = rawUsername.trim().toLowerCase();

  for (const archiveUrl of archives) {
    if (collected.length >= maxGames) break;
    const gRes = await fetch(archiveUrl, { headers: CHESSCOM_HEADERS });
    if (!gRes.ok) continue;
    const gJson = (await gRes.json()) as {
      games?: Array<{
        uuid?: string;
        url: string;
        pgn?: string;
        time_class?: string;
        end_time?: number;
        white?: { username: string; rating: number; result?: string };
        black?: { username: string; rating: number; result?: string };
      }>;
    };

    const monthGames = [...(gJson.games ?? [])].reverse();
    for (const g of monthGames) {
      if (!g.pgn) continue;
      const wUser = g.white?.username ?? "Blancs";
      const bUser = g.black?.username ?? "Noirs";
      const isWhite = wUser.toLowerCase() === lowerTarget;
      const myResult = isWhite ? g.white?.result : g.black?.result;
      const playerWon =
        myResult === "win"
          ? true
          : myResult === "agreed" ||
              myResult === "repetition" ||
              myResult === "stalemate" ||
              myResult === "insufficient" ||
              myResult === "timevsinsufficient"
            ? null
            : false;

      const resultText =
        playerWon === true ? "Victoire" : playerWon === null ? "Nulle" : "Défaite";

      collected.push({
        id: g.uuid ?? g.url,
        url: g.url,
        white: wUser,
        black: bUser,
        whiteRating: g.white?.rating ?? 0,
        blackRating: g.black?.rating ?? 0,
        resultText,
        playerWon,
        playerColor: isWhite ? "white" : "black",
        timeClass: g.time_class ?? "blitz",
        endTime: g.end_time ?? 0,
        pgn: g.pgn,
      });
      if (collected.length >= maxGames) break;
    }
  }

  return {
    username: profileJson.username ?? rawUsername.trim(),
    avatar: profileJson.avatar,
    title: profileJson.title,
    country: profileJson.country?.split("/").pop(),
    ratings: {
      bullet: statsJson.chess_bullet?.last?.rating,
      blitz: statsJson.chess_blitz?.last?.rating,
      rapid: statsJson.chess_rapid?.last?.rating,
    },
    recentGames: collected,
  };
}

export async function runBatchDiagnosticScan(params: {
  stockfish: StockfishPool;
  ollamaUrl: string;
  ollamaModel: string;
  username: string;
  maxGames: number;
}): Promise<BatchScanResponse> {
  const profile = await fetchChessComProfileAndGames(params.username, params.maxGames);
  const games = profile.recentGames.slice(0, params.maxGames);
  if (games.length === 0) {
    throw new Error("Aucune partie PGN récente trouvée sur ce compte Chess.com.");
  }

  let wins = 0;
  const phaseAcc = { opening: [] as number[], middlegame: [] as number[], endgame: [] as number[] };
  const phaseBlunders = { opening: 0, middlegame: 0, endgame: 0 };
  let impulsiveBlunders = 0;
  let timeTroubleBlunders = 0;

  const openingMap = new Map<
    string,
    { eco: string; name: string; games: number; wins: number; eval10Sum: number }
  >();
  const allBlunders: CriticalBlunderPuzzle[] = [];

  for (const game of games) {
    if (game.playerWon === true) wins += 1;
    else if (game.playerWon === null) wins += 0.5;

    const tree = new GameTree();
    tree.loadPgnMoves(game.pgn);
    const mainline = tree.getMainlineNodes().slice(0, 80); // Cap at 40 full moves per game for fast batch speed
    if (mainline.length < 4) continue;

    const clocks = extractPgnClockSeconds(game.pgn);
    const sanList = mainline.map((n) => n.san).filter((s): s is string => Boolean(s));
    const op = detectOpening(sanList) ?? { eco: "A00", name: "Ouverture Standard" };

    // Sample player's own moves (evaluate before & after player's move at ultra-fast depth 6)
    let move10EvalForPlayer = 0;
    for (let idx = 0; idx < mainline.length; idx++) {
      const node = mainline[idx]!;
      const mover: "white" | "black" = node.ply % 2 === 1 ? "white" : "black";
      if (mover !== game.playerColor) continue;

      const fenBefore = idx === 0 ? tree.root.fen : mainline[idx - 1]!.fen;
      const beforeRes = await params.stockfish.analyze(fenBefore, 6, 1);
      const afterRes = await params.stockfish.analyze(node.fen, 6, 1);

      const beforeTop = beforeRes.lines[0];
      const afterTop = afterRes.lines[0];
      if (!beforeTop || !afterTop) continue;

      const sign = game.playerColor === "white" ? 1 : -1;
      const cpBeforePlayer = beforeTop.evalCpWhite * sign;
      const cpAfterPlayer = afterTop.evalCpWhite * sign;

      if (Math.ceil(node.ply / 2) <= 10) {
        move10EvalForPlayer = cpAfterPlayer;
      }

      const winBefore = cpToWinPercent(cpBeforePlayer);
      const winAfter = cpToWinPercent(cpAfterPlayer);
      const playedBest = node.uci === beforeTop.bestUci;
      const acc = playedBest ? 100 : computeMoveAccuracy(winBefore, winAfter);

      const moveNumber = Math.ceil(node.ply / 2);
      const phase: "opening" | "middlegame" | "endgame" =
        moveNumber <= 10 ? "opening" : moveNumber <= 26 ? "middlegame" : "endgame";

      phaseAcc[phase].push(acc);

      const dropWin = winBefore - winAfter;
      const dropPawns = (cpBeforePlayer - cpAfterPlayer) / 100;

      if (!playedBest && dropWin >= 18 && dropPawns >= 1.8) {
        phaseBlunders[phase]++;

        // Time management check from PGN [%clk]
        const clkNow = clocks[idx];
        const clkPrev = idx >= 2 ? clocks[idx - 2] : undefined;
        if (clkNow !== undefined) {
          if (clkNow < 20) {
            timeTroubleBlunders++;
          } else if (clkPrev !== undefined && clkNow > 60 && clkPrev - clkNow < 2.5) {
            impulsiveBlunders++;
          }
        }

        allBlunders.push({
          gameLabel: `${game.white} vs ${game.black}`,
          moveNumber,
          playerColor: game.playerColor,
          fenBefore,
          playedSan: node.san!,
          bestSan: beforeTop.bestSan,
          bestUci: beforeTop.bestUci,
          evalDropPawns: Math.round(dropPawns * 10) / 10,
          phase,
        });
      }
    }

    const opKey = `${op.eco}:${op.name}`;
    const existing = openingMap.get(opKey) ?? {
      eco: op.eco,
      name: op.name,
      games: 0,
      wins: 0,
      eval10Sum: 0,
    };
    existing.games += 1;
    existing.wins += game.playerWon === true ? 1 : game.playerWon === null ? 0.5 : 0;
    existing.eval10Sum += move10EvalForPlayer;
    openingMap.set(opKey, existing);
  }

  const avg = (arr: number[]) =>
    arr.length === 0 ? 85 : Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 10) / 10;

  const openingAcc = avg(phaseAcc.opening);
  const middlegameAcc = avg(phaseAcc.middlegame);
  const endgameAcc = avg(phaseAcc.endgame);
  const allAccs = [...phaseAcc.opening, ...phaseAcc.middlegame, ...phaseAcc.endgame];
  const overallAccuracy = avg(allAccs);
  const overallWinRatePct = Math.round((wins / games.length) * 100);

  const openingsStats: OpeningDiagnosticStat[] = [...openingMap.values()].map((o) => ({
    eco: o.eco,
    name: o.name,
    games: o.games,
    winRatePct: Math.round((o.wins / o.games) * 100),
    avgEvalMove10Cp: Math.round(o.eval10Sum / o.games),
  }));

  const bestOpenings = [...openingsStats]
    .sort((a, b) => b.winRatePct - a.winRatePct || b.games - a.games)
    .slice(0, 3);
  const weakestOpenings = [...openingsStats]
    .filter((o) => !bestOpenings.includes(o))
    .sort((a, b) => a.winRatePct - b.winRatePct || b.games - a.games)
    .slice(0, 3);

  // Build concrete, data-driven training priorities
  const priorities: string[] = [];
  const weakestPhase = [
    { label: "les Finales", val: endgameAcc, blunders: phaseBlunders.endgame },
    { label: "le Milieu de jeu tactique", val: middlegameAcc, blunders: phaseBlunders.middlegame },
    { label: "la sortie d'Ouverture", val: openingAcc, blunders: phaseBlunders.opening },
  ].sort((a, b) => a.val - b.val)[0]!;

  priorities.push(
    `Travailler en priorité ${weakestPhase.label} (précision mesurée : ${weakestPhase.val}%, ${weakestPhase.blunders} gaffes détectées).`,
  );

  if (weakestOpenings[0] && weakestOpenings[0].winRatePct < 50) {
    priorities.push(
      `Réviser les plans de "${weakestOpenings[0].name}" (${weakestOpenings[0].winRatePct}% de réussite sur ${weakestOpenings[0].games} partie(s)).`,
    );
  }

  if (impulsiveBlunders > 0) {
    priorities.push(
      `Freiner l'impulsivité : ${impulsiveBlunders} gaffe(s) ont été jouées en moins de 2,5s alors qu'il restait plus d'une minute à la pendule.`,
    );
  } else if (timeTroubleBlunders > 0) {
    priorities.push(
      `Améliorer la gestion du Zeitnot : ${timeTroubleBlunders} gaffe(s) commises sous la barre des 20 secondes.`,
    );
  } else {
    priorities.push(
      "S'entraîner sur tes positions critiques ci-dessous pour éliminer les pièces laissées en prise.",
    );
  }

  allBlunders.sort((a, b) => b.evalDropPawns - a.evalDropPawns);
  const criticalBlunders = allBlunders.slice(0, 6);

  // Optional quick synthesis from ASUS RTX 2070 Ollama
  let coachSynthesis: string | undefined;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    const llmRes = await fetch(`${params.ollamaUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        model: params.ollamaModel,
        stream: false,
        messages: [
          {
            role: "system",
            content:
              "Tu es le Coach d'Échecs GambitLab. Rédige un bilan encourageant et ultra-concret en 3 phrases courtes à partir des statistiques suivantes.",
          },
          {
            role: "user",
            content: `Joueur: ${profile.username} | Parties analysées: ${games.length} | Winrate: ${overallWinRatePct}% | Précision Ouverture: ${openingAcc}%, Milieu: ${middlegameAcc}%, Finale: ${endgameAcc}% | Pire ouverture: ${weakestOpenings[0]?.name ?? "N/A"} | Gaffes impulsives: ${impulsiveBlunders}, Gaffes zeitnot: ${timeTroubleBlunders}.`,
          },
        ],
      }),
    });
    clearTimeout(timer);
    if (llmRes.ok) {
      const data = (await llmRes.json()) as { message?: { content?: string } };
      coachSynthesis = data.message?.content?.trim();
    }
  } catch {
    // Graceful fallback if Ollama is busy
  }

  return {
    username: profile.username,
    gamesAnalyzed: games.length,
    overallWinRatePct,
    overallAccuracy,
    phaseAccuracy: {
      opening: openingAcc,
      middlegame: middlegameAcc,
      endgame: endgameAcc,
    },
    phaseBlunders,
    timeManagement: {
      impulsiveBlunders,
      timeTroubleBlunders,
    },
    bestOpenings,
    weakestOpenings,
    trainingPriorities: priorities,
    coachSynthesis,
    criticalBlunders,
  };
}
