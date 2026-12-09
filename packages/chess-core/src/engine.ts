import { explainReview } from "./explain.js";
import type {
  BotConfig,
  BotMoveResponse,
  EngineAnalyzeResponse,
  EngineLine,
  GameReviewResponse,
  MoveClassification,
  ReviewedPly,
  SideReviewSummary,
} from "@gambitlab/protocol";
import { classifyWinPercentDrop, cpToWinPercent, GameTree, uciSequenceToSan } from "./index.js";
import { bookLength, detectOpening, pickStyleBookSan } from "./openings.js";
import {
  gameAccuracy,
  buildFrenchMoveComment,
  computeMoveAccuracy,
  describeMove,
  parsePgnHeaders,
} from "./review-helpers.js";
import { selectStyledMove } from "./style-selector.js";

export interface RawMultiPvResult {
  turn: "white" | "black";
  lines: EngineLine[];
}

/** Stockfish, wherever it runs: server process or the desktop app's bundled binary. */
export type AnalyzeFn = (fen: string, depth: number, multipv: number) => Promise<RawMultiPvResult>;

/** Parses the raw UCI output of one `go depth N`. */
export function parseUciAnalysis(fen: string, rawLines: string[]): RawMultiPvResult {
  const turn: "white" | "black" = fen.split(" ")[1] === "b" ? "black" : "white";
  const sign = turn === "white" ? 1 : -1;
  // Keep the deepest info record for each multipv slot
  const byMultiPv = new Map<
    number,
    { depth: number; cpMover: number; mateMover: number | null; pvUci: string[] }
  >();

  for (const line of rawLines) {
    if (!line.startsWith("info ") || !line.includes(" pv ")) continue;
    // A score marked lowerbound/upperbound is a provisional bound from a re-search, not an evaluation
    if (/\b(lowerbound|upperbound)\b/.test(line)) continue;
    const depthMatch = /\bdepth (\d+)/.exec(line);
    const mpvMatch = /\bmultipv (\d+)/.exec(line);
    const scoreMatch = /\bscore (cp|mate) (-?\d+)/.exec(line);
    const pvIdx = line.indexOf(" pv ");
    if (!depthMatch || !scoreMatch || pvIdx === -1) continue;

    const d = Number(depthMatch[1]);
    const mpv = mpvMatch ? Number(mpvMatch[1]) : 1;
    const kind = scoreMatch[1];
    const val = Number(scoreMatch[2]);
    const pvUci = line
      .slice(pvIdx + 4)
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 6);
    if (pvUci.length === 0) continue;

    const prev = byMultiPv.get(mpv);
    if (!prev || d >= prev.depth) {
      const mateMover = kind === "mate" ? val : null;
      const cpMover =
        kind === "mate" ? (val > 0 ? 10000 - val * 10 : -10000 - val * 10) : val;
      byMultiPv.set(mpv, { depth: d, cpMover, mateMover, pvUci });
    }
  }

  const lines: EngineLine[] = [...byMultiPv.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([mpv, item]) => {
      const pvSan = uciSequenceToSan(fen, item.pvUci);
      return {
        multipv: mpv,
        evalCpWhite: item.cpMover * sign,
        mateWhite: item.mateMover !== null ? item.mateMover * sign : null,
        bestUci: item.pvUci[0]!,
        bestSan: pvSan[0] ?? item.pvUci[0]!,
        pvUci: item.pvUci,
        pvSan,
      };
    });

  return { turn, lines };
}

export async function analyzePosition(
  analyze: AnalyzeFn,
  req: { fen: string; depth: number; multipv: number; movesSan?: string[] },
): Promise<EngineAnalyzeResponse> {
  const result = await analyze(req.fen, req.depth, req.multipv);
  const evalCpWhite = result.lines[0]?.evalCpWhite ?? 0;
  return {
    fen: req.fen,
    turn: result.turn,
    evalCpWhite,
    mateWhite: result.lines[0]?.mateWhite ?? null,
    winPercentWhite: cpToWinPercent(evalCpWhite),
    opening: req.movesSan ? detectOpening(req.movesSan) : null,
    lines: result.lines,
  };
}

export async function chooseBotMove(
  analyze: AnalyzeFn,
  { fen, movesSan, bot }: { fen: string; movesSan: string[]; bot: BotConfig },
): Promise<BotMoveResponse> {
  const tree = new GameTree(fen);
  if (tree.getStatus().isGameOver) throw new Error("La partie est déjà terminée.");

  // Story rule: no capture at all (the caller says until when)
  const isCapture = (uci: string) => (new GameTree(fen).playUci(uci)?.san ?? "").includes("x");
  const bookSan = pickStyleBookSan(movesSan, bot.playstyle);
  if (bookSan && !(bot.noCapture && bookSan.includes("x"))) {
    const testNode = tree.playSan(bookSan);
    if (testNode && testNode.uci && testNode.san) {
      const quick = await analyze(testNode.fen, 8, 1);
      return {
        uci: testNode.uci,
        san: testNode.san,
        evalCpWhite: quick.lines[0]?.evalCpWhite ?? 0,
        source: "opening_book",
        flavorLine: `Je connais bien cette ouverture.`,
      };
    }
  }

  // Weaker bots look less deep and at more moves, so the human pick has real alternatives
  const searchDepth = bot.elo < 1000 ? 5 : bot.elo < 1500 ? 7 : bot.elo < 2000 ? 10 : bot.elo < 2400 ? 12 : 15;
  const analysis = await analyze(fen, searchDepth, bot.elo < 2000 ? 10 : 6);
  const sign = analysis.turn === "white" ? 1 : -1;

  let lines = analysis.lines;
  if (bot.noCapture) {
    lines = lines.filter((l) => !isCapture(l.bestUci));
    if (lines.length === 0) {
      // Every good move captures: any quiet move, else the best one (no legal quiet move)
      const quiet = [...tree.getLegalDests()].flatMap(([o, ds]) => ds.map((d) => o + d)).find((u) => !isCapture(u));
      const node = quiet ? new GameTree(fen).playUci(quiet) : null;
      if (node?.uci && node.san) return { uci: node.uci, san: node.san, evalCpWhite: analysis.lines[0]?.evalCpWhite ?? 0, source: "style_engine", flavorLine: "Patience..." };
      lines = analysis.lines;
    }
  }
  const candidates = lines.map((l) => ({
    uci: l.bestUci,
    evalCpMover: l.evalCpWhite * sign,
  }));

  const styled = selectStyledMove(fen, candidates, bot);
  if (!styled) {
    const fallback = lines[0]!;
    return {
      uci: fallback.bestUci,
      san: fallback.bestSan,
      evalCpWhite: fallback.evalCpWhite,
      source: "style_engine",
      flavorLine: "À toi de jouer !",
    };
  }

  const matchingLine = lines.find((l) => l.bestUci === styled.uci) ?? lines[0];
  return {
    uci: styled.uci,
    san: styled.san,
    evalCpWhite: matchingLine?.evalCpWhite ?? 0,
    source: "style_engine",
    flavorLine: styled.flavorLine,
  };
}

function emptySummary(): SideReviewSummary {
  return { accuracy: 100, book: 0, best: 0, good: 0, inaccuracy: 0, mistake: 0, blunder: 0 };
}

export async function runFullGameReview(
  analyze: AnalyzeFn,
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
    // Depth 8 missed too many mistakes; 12 stays quick (time capped by the server)
    const res = await analyze(fen, 12, 1);
    const top = res.lines[0];
    evals.push({
      evalCpWhite: top?.evalCpWhite ?? 0,
      mateWhite: top?.mateWhite ?? null,
      bestSan: top?.bestSan ?? "",
      bestUci: top?.bestUci ?? "",
    });
  }

  const plies: ReviewedPly[] = [];
  const accs: number[] = [];
  const movers: ("white" | "black")[] = [];
  const winsWhite: number[] = [cpToWinPercent(evals[0]?.evalCpWhite ?? 0)];
  const whiteSum = emptySummary();
  const blackSum = emptySummary();
  /** Opening theory: these first moves are "book", unless the engine finds them clearly bad */
  const inBook = bookLength(mainline.map((n) => n.san ?? ""));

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
    const sign = mover === "white" ? 1 : -1;
    const clampCp = (cp: number) => Math.max(-1500, Math.min(1500, cp));
    const cpLoss = Math.max(0, (clampCp(before.evalCpWhite) - clampCp(afterCpWhite)) * sign);
    const judged: MoveClassification = playedEngineBest ? "best" : classifyWinPercentDrop(winBeforeMover, winAfterMover, cpLoss);
    const classification: MoveClassification =
      i < inBook && (judged === "best" || judged === "good") ? "book" : judged;

    const accuracy = playedEngineBest || classification === "book" ? 100 : computeMoveAccuracy(winBeforeMover, winAfterMover);
    const targetSum = mover === "white" ? whiteSum : blackSum;
    accs.push(accuracy);
    movers.push(mover);
    winsWhite.push(winAfterWhite);

    if (classification === "book") {
      targetSum.book = (targetSum.book ?? 0) + 1;
    } else if (classification === "best" || classification === "great" || classification === "brilliant") {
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

  const total = gameAccuracy(winsWhite, accs, movers);
  whiteSum.accuracy = total.white;
  blackSum.accuracy = total.black;

  // The comments say why, from the next position's best move (the opponent's answer)
  return explainReview({
    headers,
    opening,
    whiteSummary: whiteSum,
    blackSummary: blackSum,
    plies,
  });
}

