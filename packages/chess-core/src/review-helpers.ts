import { Chess } from "chessops/chess";
import { parseFen } from "chessops/fen";
import { makeSan } from "chessops/san";
import { makeSquare, parseUci } from "chessops/util";
import type { MoveClassification } from "@gambitlab/protocol";

export interface ParsedPgnHeaders {
  white: string;
  black: string;
  whiteElo?: string;
  blackElo?: string;
  result?: string;
  date?: string;
}

export function parsePgnHeaders(pgnText: string): ParsedPgnHeaders {
  const getTag = (name: string): string | undefined => {
    const re = new RegExp(`\\[${name}\\s+"([^"]*)"\\]`, "i");
    const m = re.exec(pgnText);
    return m?.[1]?.trim() || undefined;
  };

  return {
    white: getTag("White") ?? "Blancs",
    black: getTag("Black") ?? "Noirs",
    whiteElo: getTag("WhiteElo"),
    blackElo: getTag("BlackElo"),
    result: getTag("Result"),
    date: getTag("UTCDate") ?? getTag("Date"),
  };
}

/**
 * Extracts per-ply remaining clock seconds from PGN `[%clk H:MM:SS]` annotations (used by Chess.com & Lichess).
 */
export function extractPgnClockSeconds(pgnText: string): number[] {
  const clocks: number[] = [];
  const regex = /\[%clk\s+(\d+):(\d+):(\d+(?:\.\d+)?)\]/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(pgnText)) !== null) {
    const h = Number(match[1]);
    const m = Number(match[2]);
    const s = Number(match[3]);
    clocks.push(h * 3600 + m * 60 + s);
  }
  return clocks;
}

/**
 * Lichess official move accuracy formula [0..100] from win% drop.
 */
export function computeMoveAccuracy(winBeforeMover: number, winAfterMover: number): number {
  const drop = Math.max(0, winBeforeMover - winAfterMover);
  const raw = 103.1668 * Math.exp(-0.04354 * drop) - 3.1669;
  return Math.max(0, Math.min(100, Math.round(raw * 10) / 10));
}

/**
 * Game accuracy as Lichess computes it: a plain average is far too kind, since once a game is
 * lost every later move costs nothing. Here quiet moves weigh little, moves in sharp positions
 * weigh a lot (volatility of the winning chances), and a harmonic mean makes each blunder count.
 * winPercentsWhite: one value per position, the start included (moves + 1 values).
 */
export function gameAccuracy(
  winPercentsWhite: number[],
  moveAccuracies: number[],
  movers: ("white" | "black")[],
): { white: number; black: number } {
  const n = moveAccuracies.length;
  const size = Math.max(2, Math.min(8, Math.floor(n / 10)));
  const windows: number[][] = [];
  const first = winPercentsWhite.slice(0, size);
  for (let i = 0; i < Math.min(size - 2, n); i++) windows.push(first);
  for (let i = 0; i + size <= winPercentsWhite.length && windows.length < n; i++) {
    windows.push(winPercentsWhite.slice(i, i + size));
  }
  while (windows.length < n) windows.push(windows.at(-1) ?? first);
  const weights = windows.map((w) => {
    const mean = w.reduce((a, b) => a + b, 0) / w.length;
    const sd = Math.sqrt(w.reduce((a, b) => a + (b - mean) ** 2, 0) / w.length);
    return Math.max(0.5, Math.min(12, sd));
  });
  const side = (color: "white" | "black") => {
    const idx = movers.map((m, i) => (m === color ? i : -1)).filter((i) => i >= 0);
    if (idx.length === 0) return 100;
    const wSum = idx.reduce((a, i) => a + weights[i]!, 0);
    const weighted = idx.reduce((a, i) => a + moveAccuracies[i]! * weights[i]!, 0) / wSum;
    const harmonic = idx.length / idx.reduce((a, i) => a + 1 / Math.max(1, moveAccuracies[i]!), 0);
    return Math.round(((weighted + harmonic) / 2) * 10) / 10;
  };
  return { white: side("white"), black: side("black") };
}

const ROLE_FR: Record<string, string> = {
  pawn: "le pion",
  knight: "le cavalier",
  bishop: "le fou",
  rook: "la tour",
  queen: "la dame",
  king: "le roi",
};

const capitalize = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

function loadPosition(fen: string): Chess | null {
  const setup = parseFen(fen);
  if (setup.isErr) return null;
  const pos = Chess.fromSetup(setup.value);
  return pos.isErr ? null : pos.value;
}

/** "Le fou b5 prend le cavalier en c6" — a move in plain French, no notation to decode. */
export function describeMove(fenBefore: string, uci: string): string {
  const pos = loadPosition(fenBefore);
  const move = parseUci(uci);
  if (!pos || !move || !("from" in move) || !pos.isLegal(move)) return uci;

  const san = makeSan(pos, move);
  const suffix = san.endsWith("#") ? " : échec et mat" : san.endsWith("+") ? " avec échec" : "";
  if (san.startsWith("O-O-O")) return `Grand roque${suffix}`;
  if (san.startsWith("O-O")) return `Petit roque${suffix}`;

  const role = pos.board.get(move.from)!.role;
  const captured = pos.board.get(move.to)?.role ?? (san.includes("x") ? "pawn" : null);
  const from = makeSquare(move.from);
  const to = makeSquare(move.to);
  const action = captured
    ? `prend ${ROLE_FR[captured]} en ${to}`
    : role === "pawn"
      ? `avance en ${to}`
      : `va en ${to}`;
  const promo = move.promotion
    ? ` et devient ${move.promotion === "queen" || move.promotion === "rook" ? "une" : "un"} ${ROLE_FR[move.promotion]!.split(" ")[1]}`
    : "";
  return `${capitalize(ROLE_FR[role]!)} ${from} ${action}${promo}${suffix}`;
}

/** Piece placement as text: LLMs read this far better than a FEN. */
export function describePosition(fen: string): string {
  const pos = loadPosition(fen);
  if (!pos) return "";
  const side = (color: "white" | "black") => {
    const parts: string[] = [];
    for (const role of ["king", "queen", "rook", "bishop", "knight", "pawn"] as const) {
      const squares = [...pos.board.pieces(color, role)].map(makeSquare);
      if (squares.length > 0) parts.push(`${ROLE_FR[role]!.split(" ")[1]} ${squares.join(" ")}`);
    }
    return parts.join(", ");
  };
  return `Blancs : ${side("white")}. Noirs : ${side("black")}. Trait aux ${
    pos.turn === "white" ? "Blancs" : "Noirs"
  }.`;
}

/** Nf3 -> Cf3 (French letters). */
export function frenchSan(san: string): string {
  const map: Record<string, string> = { K: "R", Q: "D", R: "T", B: "F", N: "C" };
  return san.replace(/[KQRBN]/g, (l) => map[l]!);
}

export function evalInWords(evalCpWhite: number, mateWhite: number | null): string {
  const side = evalCpWhite >= 0 ? "Blancs" : "Noirs";
  if (mateWhite === 0) return "échec et mat";
  if (mateWhite !== null) return `mat en ${Math.abs(mateWhite)} pour les ${side}`;
  const abs = Math.abs(evalCpWhite);
  if (abs < 50) return "position équilibrée";
  if (abs < 150) return `léger avantage aux ${side}`;
  if (abs < 350) return `net avantage aux ${side}`;
  return `avantage décisif aux ${side}`;
}

export function buildFrenchMoveComment(params: {
  classification: MoveClassification;
  isEngineBest: boolean;
  bestText: string;
  evalBeforeWhiteCp: number;
  mateBefore: number | null;
  evalAfterWhiteCp: number;
  mateAfter: number | null;
}): string {
  const bestText = params.bestText.charAt(0).toLowerCase() + params.bestText.slice(1);
  const before = evalInWords(params.evalBeforeWhiteCp, params.mateBefore);
  const after = evalInWords(params.evalAfterWhiteCp, params.mateAfter);
  const shift =
    before === after
      ? `On reste sur : ${after}.`
      : `On passe de « ${before} » à « ${after} ».`;

  switch (params.classification) {
    case "book":
      return `Coup théorique : un coup connu de cette ouverture. ${capitalize(after)}.`;
    case "brilliant":
    case "great":
    case "best":
      return `${params.isEngineBest ? "Le meilleur coup de la position." : "Excellent coup."} ${capitalize(after)}.`;
    case "good":
      return `Rien de grave. ${capitalize(after)}.`;
    case "inaccuracy":
      return `${shift} Un peu mieux : ${bestText}.`;
    case "mistake":
      return `${shift} Il fallait jouer : ${bestText}.`;
    case "blunder":
    case "missed_win":
      return `${shift} Il fallait jouer : ${bestText}.`;
  }
}
