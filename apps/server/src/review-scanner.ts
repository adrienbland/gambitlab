import {
  classifyWinPercentDrop,
  computeMoveAccuracy,
  cpToWinPercent,
  detectOpening,
  extractPgnClockSeconds,
  gameAccuracy,
  GameTree,
} from "@gambitlab/chess-core";
import type {
  BatchScanResponse,
  ChessComGameSummary,
  ChessComProfileResponse,
  CriticalBlunderPuzzle,
  ScanGame,
  ScanOpening,
  ScanPhase,
  ScanPriority,
  ScanSplit,
} from "@gambitlab/protocol";
import type { StockfishPool } from "./stockfish.js";

const CHESSCOM_HEADERS = {
  "User-Agent": "chess-study-client/0.3",
  Accept: "application/json",
};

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

  // Month by month back in time until enough games (a quiet player has few per month)
  const archives = [...(archivesJson.archives ?? [])].reverse().slice(0, 24);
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
        rated?: boolean;
        end_time?: number;
        /** "chess", or a variant: "chess960", "kingofthehill", "threecheck", "crazyhouse", "bughouse" */
        rules?: string;
        white?: { username: string; rating: number; result?: string };
        black?: { username: string; rating: number; result?: string };
      }>;
    };

    const monthGames = [...(gJson.games ?? [])].reverse();
    for (const g of monthGames) {
      // Variants follow other rules: standard Stockfish would judge them wrongly
      if (!g.pgn || (g.rules && g.rules !== "chess")) continue;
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
        rated: g.rated,
        endTime: g.end_time ?? 0,
        endReason: (playerWon === true ? (isWhite ? g.black?.result : g.white?.result) : myResult) ?? "",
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

type Phase = "opening" | "middlegame" | "endgame";
const PIECE_VALUE: Record<string, number> = { q: 9, r: 5, b: 3, n: 3 };
/** Endgame once little material is left (both sides, pawns and kings aside), opening for the first 10 moves. */
function phaseOf(fen: string, moveNumber: number): Phase {
  let material = 0;
  for (const c of fen.split(" ")[0]!) material += PIECE_VALUE[c.toLowerCase()] ?? 0;
  if (material <= 26) return "endgame";
  return moveNumber <= 10 ? "opening" : "middlegame";
}
const round1 = (n: number) => Math.round(n * 10) / 10;
/** French numbers and plurals in the sentences shown to the player */
const fr = (n: number) => String(n).replace(".", ",");
const plural = (n: number, one: string, many: string) => `${fr(n)} ${n >= 2 ? many : one}`;
const mean = (a: number[]) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
const TIME_CLASS: Record<string, string> = { bullet: "Bullet", blitz: "Blitz", rapid: "Rapide", daily: "Par correspondance" };

/**
 * Diagnostic of a player's recent Chess.com games: every position analysed once by Stockfish
 * (dedicated engines), then only figures that can be checked: accuracy as Lichess computes it,
 * results by colour, time control and opening, mistakes by phase, conversion, clock.
 */
export async function runBatchDiagnosticScan(params: {
  /** Engines of their own, so a scan never holds up games and analysis */
  engines: StockfishPool[];
  username: string;
  maxGames: number;
}): Promise<BatchScanResponse> {
  const profile = await fetchChessComProfileAndGames(params.username, params.maxGames);
  const source = profile.recentGames.slice(0, params.maxGames);
  if (source.length === 0) throw new Error("Aucune partie récente trouvée sur ce compte Chess.com.");

  const parsed = source.map((game) => {
    const tree = new GameTree();
    tree.loadPgnMoves(game.pgn);
    const mainline = tree.getMainlineNodes().slice(0, 160); // 80 moves each at most
    return { game, tree, fens: [tree.root.fen, ...mainline.map((n) => n.fen)], mainline };
  });

  // Every position once, spread over the engines
  const todo = [...new Set(parsed.flatMap((p) => (p.mainline.length >= 4 ? p.fens : [])))];
  const evals = new Map<string, { cp: number; bestUci: string }>();
  await Promise.all(
    params.engines.map(async (engine) => {
      for (let fen = todo.pop(); fen !== undefined; fen = todo.pop()) {
        // One position the engine cannot read must not sink the whole report: its game is set aside
        try {
          const top = (await engine.analyze(fen, 8, 1, 1500)).lines[0];
          evals.set(fen, { cp: top?.evalCpWhite ?? 0, bestUci: top?.bestUci ?? "" });
        } catch {
          // left out of evals
        }
      }
    }),
  );

  const games: ScanGame[] = [];
  const phaseAcc: Record<Phase, number[]> = { opening: [], middlegame: [], endgame: [] };
  const phaseErrors: Record<Phase, { mistakes: number; blunders: number }> = {
    opening: { mistakes: 0, blunders: 0 },
    middlegame: { mistakes: 0, blunders: 0 },
    endgame: { mistakes: 0, blunders: 0 },
  };
  const allBlunders: CriticalBlunderPuzzle[] = [];
  let timeTroubleBlunders = 0;
  let fastBlunders = 0;
  let gamesWithClock = 0;

  let skipped = 0;
  for (const { game, fens, mainline } of parsed) {
    if (mainline.length < 4) {
      skipped++;
      continue;
    }
    if (fens.some((f) => !evals.has(f))) {
      skipped++;
      continue;
    }
    const me = game.playerColor;
    const sign = me === "white" ? 1 : -1;
    const winsWhite = fens.map((f) => cpToWinPercent(evals.get(f)?.cp ?? 0));
    // Correspondence clocks count in days: no "played too fast" there
    const clocks = game.timeClass === "daily" ? [] : extractPgnClockSeconds(game.pgn);
    if (clocks.length) gamesWithClock++;
    const increment = Number(/\[TimeControl "\d+\+(\d+)"\]/.exec(game.pgn)?.[1] ?? 0);

    const accs: number[] = [];
    const movers: ("white" | "black")[] = [];
    const counts = { best: 0, good: 0, inaccuracy: 0, mistake: 0, blunder: 0 };
    let evalAfterOpeningCp: number | null = null;
    let best = 0;
    let worst = 100;

    mainline.forEach((node, idx) => {
      const mover: "white" | "black" = fens[idx]!.split(" ")[1] === "b" ? "black" : "white";
      const before = evals.get(fens[idx]!)!;
      const after = evals.get(fens[idx + 1]!)!;
      const moverSign = mover === "white" ? 1 : -1;
      const winBefore = cpToWinPercent(before.cp * moverSign);
      const winAfter = cpToWinPercent(after.cp * moverSign);
      const playedBest = node.uci === before.bestUci;
      const acc = playedBest ? 100 : computeMoveAccuracy(winBefore, winAfter);
      accs.push(acc);
      movers.push(mover);
      if (mover !== me) return;

      const myWin = cpToWinPercent(after.cp * sign);
      best = Math.max(best, myWin);
      worst = Math.min(worst, myWin);
      const moveNumber = Math.ceil(node.ply / 2);
      if (moveNumber === 10) evalAfterOpeningCp = after.cp * sign;
      const phase = phaseOf(fens[idx]!, moveNumber);
      phaseAcc[phase].push(acc);
      const clampCp = (cp: number) => Math.max(-1500, Math.min(1500, cp));
      const cpLoss = Math.max(0, (clampCp(before.cp) - clampCp(after.cp)) * moverSign);
      const kind = playedBest ? "best" : classifyWinPercentDrop(winBefore, winAfter, cpLoss);
      if (kind === "best" || kind === "good" || kind === "inaccuracy" || kind === "mistake" || kind === "blunder") counts[kind]++;
      if (kind === "mistake") phaseErrors[phase].mistakes++;
      if (kind !== "blunder") return;
      phaseErrors[phase].blunders++;

      // Clock: time left after this move, and time spent on it
      const left = clocks[idx];
      const prev = idx >= 2 ? clocks[idx - 2] : undefined;
      if (left !== undefined) {
        if (left < 20) timeTroubleBlunders++;
        else if (prev !== undefined && left > 60 && prev - left + increment < 3) fastBlunders++;
      }
      allBlunders.push({
        gameLabel: `${game.white} - ${game.black}`,
        moveNumber,
        playerColor: me,
        fenBefore: fens[idx]!,
        playedSan: node.san!,
        playedUci: node.uci ?? undefined,
        winBefore: Math.round(winBefore),
        winAfter: Math.round(winAfter),
        bestSan: "",
        bestUci: before.bestUci,
        // Mate scores capped: "-20" already says it all
        evalDropPawns: round1(Math.min(20, ((before.cp - after.cp) * moverSign) / 100)),
        phase,
      });
    });

    const result: ScanGame["result"] = game.playerWon === true ? "win" : game.playerWon === null ? "draw" : "loss";
    const opening = detectOpening(mainline.map((n) => n.san!).filter(Boolean));
    games.push({
      id: game.id,
      url: game.url,
      endTime: game.endTime,
      timeClass: game.timeClass,
      color: me,
      opponent: me === "white" ? game.black : game.white,
      opponentRating: me === "white" ? game.blackRating : game.whiteRating,
      rating: me === "white" ? game.whiteRating : game.blackRating,
      result,
      endReason: game.endReason ?? "",
      opening: opening?.name ?? "Ouverture peu courante",
      accuracy: gameAccuracy(winsWhite, accs, movers)[me],
      counts,
      evalAfterOpeningCp,
      missedWin: best >= 85 && result !== "win",
      comeback: worst <= 15 && result === "win",
      pgn: game.pgn,
    });
  }
  if (games.length === 0) throw new Error("Aucune de ces parties n'a pu être analysée (trop courtes ou positions trop inhabituelles).");

  const score = (g: ScanGame[]) => (g.length ? Math.round((mean(g.map((x) => (x.result === "win" ? 1 : x.result === "draw" ? 0.5 : 0))) * 100)) : 0);
  const split = (g: ScanGame[]): ScanSplit => ({ games: g.length, scorePct: score(g), accuracy: round1(mean(g.map((x) => x.accuracy))) });
  const n = games.length;
  const phase = (p: Phase): ScanPhase => ({
    moves: phaseAcc[p].length,
    accuracy: round1(mean(phaseAcc[p])),
    mistakesPerGame: round1(phaseErrors[p].mistakes / n),
    blundersPerGame: round1(phaseErrors[p].blunders / n),
  });
  const phases = { opening: phase("opening"), middlegame: phase("middlegame"), endgame: phase("endgame") };

  const byTimeClass: Record<string, ScanSplit> = {};
  for (const tc of new Set(games.map((g) => g.timeClass))) byTimeClass[TIME_CLASS[tc] ?? tc] = split(games.filter((g) => g.timeClass === tc));

  const openingMap = new Map<string, ScanGame[]>();
  for (const g of games) openingMap.set(`${g.color}|${g.opening}`, [...(openingMap.get(`${g.color}|${g.opening}`) ?? []), g]);
  const openings: ScanOpening[] = [...openingMap.entries()]
    .map(([key, list]) => {
      const evalsCp = list.map((g) => g.evalAfterOpeningCp).filter((v): v is number => v !== null);
      const name = key.slice(key.indexOf("|") + 1);
      return {
        name,
        eco: "",
        color: list[0]!.color,
        games: list.length,
        scorePct: score(list),
        avgEvalCp: Math.round(mean(evalsCp)),
      };
    })
    .sort((a, b) => b.games - a.games || a.scorePct - b.scorePct)
    .slice(0, 10);

  const losses = games.filter((g) => g.result === "loss");
  const time = {
    timeLosses: losses.filter((g) => g.endReason === "timeout").length,
    timeTroubleBlunders,
    fastBlunders,
    gamesWithClock,
  };
  const conversion = { missedWins: games.filter((g) => g.missedWin).length, comebacks: games.filter((g) => g.comeback).length };
  const totals = games.reduce((t, g) => ({ m: t.m + g.counts.mistake, b: t.b + g.counts.blunder }), { m: 0, b: 0 });
  const byColor = { white: split(games.filter((g) => g.color === "white")), black: split(games.filter((g) => g.color === "black")) };

  // What to work on: only from the numbers above, strongest signal first
  const candidates: (ScanPriority & { weight: number })[] = [];
  const phaseLabel: Record<Phase, string> = { opening: "l'ouverture", middlegame: "le milieu de partie", endgame: "les finales" };
  const worstPhase = (Object.keys(phases) as Phase[])
    .filter((p) => phases[p].moves >= 10)
    .sort((a, b) => phases[b].blundersPerGame - phases[a].blundersPerGame || phases[a].accuracy - phases[b].accuracy)[0];
  if (worstPhase && phases[worstPhase].blundersPerGame >= 0.3) {
    candidates.push({
      weight: phases[worstPhase].blundersPerGame * 3,
      title: `Tes gaffes arrivent surtout dans ${phaseLabel[worstPhase]}`,
      detail: `${plural(phases[worstPhase].blundersPerGame, "grosse erreur", "grosses erreurs")} par partie dans cette phase, pour une précision de ${fr(phases[worstPhase].accuracy)} %.`,
      section: "phases",
    });
  }
  if (conversion.missedWins >= 2) {
    candidates.push({
      weight: conversion.missedWins / n * 10,
      title: "Tu laisses filer des parties gagnées",
      detail: `${plural(conversion.missedWins, "partie", "parties")} sur ${n} où tu avais 85 % de chances de gagner ou plus, sans gagner.`,
      section: "conversion",
    });
  }
  if (time.timeLosses >= 2 && time.timeLosses >= losses.length / 4) {
    candidates.push({
      weight: (time.timeLosses / Math.max(1, losses.length)) * 6,
      title: "La pendule te coûte des parties",
      detail: `${time.timeLosses} de tes ${losses.length} défaites sont des défaites au temps.`,
      section: "time",
    });
  }
  if (time.fastBlunders >= 2) {
    candidates.push({
      weight: time.fastBlunders / n * 8,
      title: "Des gaffes jouées trop vite",
      detail: `${time.fastBlunders >= 2 ? `${time.fastBlunders} grosses erreurs jouées` : "1 grosse erreur jouée"} en moins de 3 secondes, alors qu'il te restait plus d'une minute.`,
      section: "time",
    });
  }
  // The opening is the problem only if the position is bad when it ends, not just the result
  const weakOpening = openings.find((o) => o.games >= 3 && (o.avgEvalCp <= -120 || (o.scorePct <= 35 && o.avgEvalCp <= 30)));
  if (weakOpening) {
    candidates.push({
      weight: 2 + (50 - weakOpening.scorePct) / 25,
      title: `Revois ${weakOpening.name} avec les ${weakOpening.color === "white" ? "Blancs" : "Noirs"}`,
      detail: `${weakOpening.scorePct} % des points sur ${weakOpening.games} parties, ${weakOpening.avgEvalCp >= 0 ? "+" : ""}${fr(round1(weakOpening.avgEvalCp / 100))} en moyenne après 10 coups.`,
      section: "openings",
    });
  }
  if (byColor.white.games >= 3 && byColor.black.games >= 3 && Math.abs(byColor.white.scorePct - byColor.black.scorePct) >= 20) {
    const weak = byColor.white.scorePct < byColor.black.scorePct ? "white" : "black";
    candidates.push({
      weight: Math.abs(byColor.white.scorePct - byColor.black.scorePct) / 10,
      title: `Tu es bien moins à l'aise avec les ${weak === "white" ? "Blancs" : "Noirs"}`,
      detail: `${byColor[weak].scorePct} % des points avec les ${weak === "white" ? "Blancs" : "Noirs"}, contre ${byColor[weak === "white" ? "black" : "white"].scorePct} % avec l'autre couleur.`,
      section: "colors",
    });
  }
  if (!candidates.length && allBlunders.length) {
    candidates.push({
      weight: 1,
      title: "Rejoue les positions où tout a basculé",
      detail: `${plural(allBlunders.length, "grosse erreur", "grosses erreurs")} sur ${n} parties : les plus coûteuses sont plus bas.`,
      section: "training",
    });
  }
  const priorities = candidates.sort((a, b) => b.weight - a.weight).slice(0, 3).map(({ weight: _w, ...p }) => p);

  return {
    version: 2,
    username: profile.username,
    analyzedAt: Date.now(),
    gamesAnalyzed: n,
    gamesSkipped: skipped,
    summary: {
      wins: games.filter((g) => g.result === "win").length,
      draws: games.filter((g) => g.result === "draw").length,
      losses: losses.length,
      scorePct: score(games),
      accuracy: round1(mean(games.map((g) => g.accuracy))),
      mistakesPerGame: round1(totals.m / n),
      blundersPerGame: round1(totals.b / n),
    },
    byColor,
    byTimeClass,
    phases,
    openings,
    time,
    conversion,
    priorities,
    criticalBlunders: allBlunders.sort((a, b) => b.evalDropPawns - a.evalDropPawns).slice(0, 8),
    games: games.sort((a, b) => a.endTime - b.endTime),
  };
}
