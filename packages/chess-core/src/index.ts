import { Chess } from "chessops/chess";
import { chessgroundDests } from "chessops/compat";
import { INITIAL_FEN, makeFen, parseFen } from "chessops/fen";
import { parsePgn } from "chessops/pgn";
import { makeSan, parseSan } from "chessops/san";
import { makeUci, parseSquare, parseUci } from "chessops/util";
import { setupPosition } from "chessops/variant";
import type { Position } from "chessops/chess";
import type { MoveClassification } from "@gambitlab/protocol";

export { INITIAL_FEN };
export * from "./openings.js";
export * from "./style-selector.js";
export * from "./bot-brain.js";
export * from "./repertoire.js";
export * from "./review-helpers.js";
export * from "./engine.js";
export * from "./premove.js";
export * from "./facts.js";
export * from "./motifs.js";

export type PieceRole = "queen" | "rook" | "bishop" | "knight" | "pawn";

export interface MaterialSummary {
  capturedByWhite: PieceRole[];
  capturedByBlack: PieceRole[];
  /** Net material score from White's perspective (e.g. +3 means White is up 3 points) */
  netWhite: number;
}

const ROLE_VALUE: Record<PieceRole, number> = {
  queen: 9,
  rook: 5,
  bishop: 3,
  knight: 3,
  pawn: 1,
};

/** Captured pieces, counted from the game's own starting position (variants, handicaps). */
export function getMaterialSummary(fen: string, startFen: string = INITIAL_FEN): MaterialSummary {
  const pos = positionFromFen(fen);
  const start = positionFromFen(startFen);
  const roles: PieceRole[] = ["queen", "rook", "bishop", "knight", "pawn"];
  const capturedByWhite: PieceRole[] = [];
  const capturedByBlack: PieceRole[] = [];
  let whiteMat = 0;
  let blackMat = 0;

  for (const role of roles) {
    const wCount = pos.board[role].intersect(pos.board.white).size();
    const bCount = pos.board[role].intersect(pos.board.black).size();
    whiteMat += wCount * ROLE_VALUE[role];
    blackMat += bCount * ROLE_VALUE[role];

    const startW = start.board[role].intersect(start.board.white).size();
    const startB = start.board[role].intersect(start.board.black).size();
    const missingBlack = Math.max(0, startB - bCount);
    for (let i = 0; i < missingBlack; i++) capturedByWhite.push(role);

    const missingWhite = Math.max(0, startW - wCount);
    for (let i = 0; i < missingWhite; i++) capturedByBlack.push(role);
  }

  return {
    capturedByWhite,
    capturedByBlack,
    netWhite: whiteMat - blackMat,
  };
}

export function isPromotionMove(fen: string, orig: string, dest: string): boolean {
  const pos = positionFromFen(fen);
  const fromSq = parseSquare(orig);
  const toSq = parseSquare(dest);
  if (fromSq === undefined || toSq === undefined) return false;
  const piece = pos.board.get(fromSq);
  if (!piece || piece.role !== "pawn") return false;
  return dest.endsWith("8") || dest.endsWith("1");
}

export function uciSequenceToSan(startFen: string, uciMoves: string[]): string[] {
  const pos = positionFromFen(startFen);
  const out: string[] = [];
  for (const uci of uciMoves) {
    const m = parseUci(uci);
    if (!m || !pos.isLegal(m)) break;
    out.push(makeSan(pos, m));
    pos.play(m);
  }
  return out;
}

export interface GameNode {
  id: string;
  parentId: string | null;
  ply: number;
  san: string | null;
  uci: string | null;
  fen: string;
  isCapture?: boolean;
  isCheck?: boolean;
  isCastle?: boolean;
  comment?: string;
  evalCp?: number;
  classification?: MoveClassification;
  children: string[];
}

export interface GameStatus {
  turn: "white" | "black";
  isCheck: boolean;
  isCheckmate: boolean;
  isStalemate: boolean;
  isInsufficientMaterial: boolean;
  /** Same position (same side to move, castling, en passant) for the third time */
  isThreefoldRepetition: boolean;
  /** 50 moves each without a capture or a pawn move */
  isFiftyMoves: boolean;
  isGameOver: boolean;
  /** A variant's own ending (king on the hill, third check, horde wiped out) */
  variantWinner?: "white" | "black" | "draw";
}

/** Position part of a FEN, without the move counters. */
const positionKey = (fen: string) => fen.split(" ").slice(0, 4).join(" ");

/**
 * Lichess official centipawn-to-winning-chance curve [0..100]
 */
export function cpToWinPercent(cp: number): number {
  const clamped = Math.max(-1500, Math.min(1500, cp));
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * clamped)) - 1);
}

/**
 * Verdict of a move from the mover's chances before and after it. "best" needs the move to be
 * as good as the engine's (cpLoss, when known, at most 0.15 pawn): in a position already won or
 * lost, almost every move keeps the chances where they are, and is only a "good" move.
 */
export function classifyWinPercentDrop(winBefore: number, winAfter: number, cpLoss?: number): MoveClassification {
  const drop = Math.max(0, winBefore - winAfter);
  if (drop <= 2) return cpLoss !== undefined && cpLoss <= 15 ? "best" : "good";
  if (drop <= 5) return "good";
  if (drop <= 10) return "inaccuracy";
  if (drop <= 20) return "mistake";
  return "blunder";
}

/** Variants with special rules (Lichess names) */
export type Variant = "standard" | "kingofthehill" | "3check" | "horde";
export const VARIANTS: Record<Variant, { label: string; rules: string; fen: string }> = {
  standard: { label: "Classique", rules: "Les échecs, tout simplement.", fen: INITIAL_FEN },
  kingofthehill: {
    label: "Roi de la colline",
    rules: "Amène ton roi au centre (d4, e4, d5 ou e5) pour gagner, ou fais mat.",
    fen: INITIAL_FEN,
  },
  "3check": {
    label: "Trois échecs",
    rules: "Donne trois échecs à l'adversaire pour gagner, ou fais mat.",
    fen: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 3+3 0 1",
  },
  horde: {
    label: "Horde",
    rules: "36 pions blancs contre une armée normale. Les Noirs gagnent en prenant tous les pions ; les Blancs, par mat.",
    fen: "rnbqkbnr/pppppppp/8/1PP2PP1/PPPPPPPP/PPPPPPPP/PPPPPPPP/PPPPPPPP w kq - 0 1",
  },
};
const VARIANT_PGN: Record<Variant, string> = { standard: "Standard", kingofthehill: "King of the Hill", "3check": "Three-check", horde: "Horde" };
/** The variant named by a PGN's [Variant "..."] header (standard when none, or unknown) */
export function variantOfPgn(pgn: string): Variant {
  const name = /\[Variant "([^"]+)"\]/i.exec(pgn)?.[1]?.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!name) return "standard";
  if (name === "kingofthehill") return "kingofthehill";
  if (name === "threecheck" || name === "3check") return "3check";
  if (name === "horde") return "horde";
  return "standard";
}
export const isVariant = (v: unknown): v is Variant => typeof v === "string" && v in VARIANTS;
const RULES = { standard: "chess", kingofthehill: "kingofthehill", "3check": "3check", horde: "horde" } as const;

function positionFromFen(fen: string, variant: Variant = "standard"): Position {
  const setup = parseFen(fen);
  if (setup.isErr) {
    throw new Error(`FEN invalide : ${fen}`);
  }
  const pos = variant === "standard" ? Chess.fromSetup(setup.value) : setupPosition(RULES[variant], setup.value);
  if (pos.isErr) {
    throw new Error(`Position illégale : ${fen}`);
  }
  return pos.value;
}

export class GameTree {
  private nodes = new Map<string, GameNode>();
  private rootId: string;
  private currentId: string;
  private nextSeq = 1;

  readonly variant: Variant;

  constructor(initialFen: string = INITIAL_FEN, variant: Variant = "standard") {
    this.variant = variant;
    positionFromFen(initialFen, variant);
    const root: GameNode = {
      id: "root",
      parentId: null,
      ply: 0,
      san: null,
      uci: null,
      fen: initialFen,
      children: [],
    };
    this.nodes.set(root.id, root);
    this.rootId = root.id;
    this.currentId = root.id;
  }

  get root(): GameNode {
    return this.nodes.get(this.rootId)!;
  }

  get current(): GameNode {
    return this.nodes.get(this.currentId)!;
  }

  getNode(id: string): GameNode | undefined {
    return this.nodes.get(id);
  }

  selectNode(id: string): boolean {
    if (!this.nodes.has(id)) return false;
    this.currentId = id;
    return true;
  }

  goToStart(): GameNode {
    this.currentId = this.rootId;
    return this.current;
  }

  goBack(): GameNode {
    const parentId = this.current.parentId;
    if (parentId && this.nodes.has(parentId)) {
      this.currentId = parentId;
    }
    return this.current;
  }

  goForward(variationIndex = 0): GameNode {
    const childId = this.current.children[variationIndex];
    if (childId && this.nodes.has(childId)) {
      this.currentId = childId;
    }
    return this.current;
  }

  goToEnd(): GameNode {
    while (this.current.children.length > 0) {
      this.currentId = this.current.children[0]!;
    }
    return this.current;
  }

  getLegalDests(): Map<string, string[]> {
    const pos = positionFromFen(this.current.fen, this.variant);
    return chessgroundDests(pos) as unknown as Map<string, string[]>;
  }

  getStatus(): GameStatus {
    const pos = positionFromFen(this.current.fen, this.variant);
    const key = positionKey(this.current.fen);
    let seen = 0;
    for (let n: GameNode | undefined = this.current; n; n = n.parentId ? this.nodes.get(n.parentId) : undefined) {
      if (positionKey(n.fen) === key) seen++;
    }
    const repetition = !pos.isCheckmate() && seen >= 3;
    const fifty = !pos.isCheckmate() && pos.halfmoves >= 100;
    return {
      turn: pos.turn,
      isCheck: pos.isCheck(),
      isCheckmate: pos.isCheckmate(),
      isStalemate: pos.isStalemate(),
      ...(pos.isVariantEnd() ? { variantWinner: pos.variantOutcome()?.winner ?? "draw" } : {}),
      isInsufficientMaterial: pos.isInsufficientMaterial(),
      isThreefoldRepetition: repetition,
      isFiftyMoves: fifty,
      // Drawn automatically, as on Lichess and Chess.com
      isGameOver: pos.isEnd() || repetition || fifty,
    };
  }

  getPathToCurrent(): GameNode[] {
    const path: GameNode[] = [];
    let cursor: GameNode | undefined = this.current;
    while (cursor && cursor.parentId !== null) {
      path.unshift(cursor);
      cursor = this.nodes.get(cursor.parentId);
    }
    return path;
  }

  playUci(uci: string): GameNode | null {
    const move = parseUci(uci);
    if (!move) return null;

    const pos = positionFromFen(this.current.fen, this.variant);
    if (!pos.isLegal(move)) return null;

    const normalizedUci = makeUci(move);
    for (const childId of this.current.children) {
      const existing = this.nodes.get(childId);
      if (existing?.uci === normalizedUci) {
        this.currentId = existing.id;
        return existing;
      }
    }

    const san = makeSan(pos, move);
    const isCapture = san.includes("x");
    const isCastle = san.startsWith("O-O");
    pos.play(move);
    const isCheck = pos.isCheck();
    const nextFen = makeFen(pos.toSetup());

    const nodeId = `n${this.nextSeq++}`;
    const nextNode: GameNode = {
      id: nodeId,
      parentId: this.current.id,
      ply: this.current.ply + 1,
      san,
      uci: normalizedUci,
      fen: nextFen,
      isCapture,
      isCheck,
      isCastle,
      children: [],
    };
    this.nodes.set(nodeId, nextNode);
    this.current.children.push(nodeId);
    this.currentId = nodeId;
    return nextNode;
  }

  playSan(sanInput: string): GameNode | null {
    const pos = positionFromFen(this.current.fen, this.variant);
    const cleaned = sanInput
      .trim()
      .replace(/[+#?!]+$/g, (m) => (m.includes("+") || m.includes("#") ? m : ""));
    const move = parseSan(pos, cleaned) ?? parseSan(pos, sanInput.trim());
    if (!move || !pos.isLegal(move)) return null;
    return this.playUci(makeUci(move));
  }

  getMainlineNodes(): GameNode[] {
    const line: GameNode[] = [];
    let cursor = this.root;
    while (cursor.children.length > 0) {
      const next = this.nodes.get(cursor.children[0]!);
      if (!next) break;
      line.push(next);
      cursor = next;
    }
    return line;
  }

  loadPgnMoves(pgnText: string): number {
    const game = parsePgn(pgnText)[0];
    if (!game) return 0;
    const fen = game.headers.get("FEN");
    if (fen && this.root.children.length === 0 && parseFen(fen).isOk) this.root.fen = fen;

    let applied = 0;
    for (const move of game.moves.mainline()) {
      if (!this.playSan(move.san)) break;
      applied++;
    }
    return applied;
  }

  toPgn(): string {
    const formatMove = (node: GameNode, forceMoveNumber: boolean): string => {
      if (!node.san) return "";
      const isWhiteMove = node.ply % 2 === 1;
      const moveNo = Math.ceil(node.ply / 2);
      const prefix = isWhiteMove
        ? `${moveNo}. `
        : forceMoveNumber
          ? `${moveNo}... `
          : "";
      let out = `${prefix}${node.san}`;
      if (node.comment) {
        out += ` { ${node.comment.replace(/[{}]/g, "")} }`;
      }
      return out;
    };

    const renderSequence = (parent: GameNode, forceMoveNumber: boolean): string => {
      if (parent.children.length === 0) return "";
      const [mainId, ...siblingVarIds] = parent.children;
      const mainNode = this.nodes.get(mainId!);
      if (!mainNode) return "";

      let out = formatMove(mainNode, forceMoveNumber);
      for (const varId of siblingVarIds) {
        const varNode = this.nodes.get(varId);
        if (!varNode) continue;
        const varContinuation = renderSequence(varNode, Boolean(varNode.comment));
        out += ` (${formatMove(varNode, true)}${varContinuation ? ` ${varContinuation}` : ""})`;
      }

      const forceNext = siblingVarIds.length > 0 || Boolean(mainNode.comment);
      const continuation = renderSequence(mainNode, forceNext);
      if (continuation) {
        out += ` ${continuation}`;
      }
      return out;
    };

    if (this.root.children.length === 0) return "*";
    const header =
      (this.variant !== "standard" ? `[Variant "${VARIANT_PGN[this.variant]}"]\n` : "") +
      (this.root.fen === INITIAL_FEN ? (this.variant !== "standard" ? "\n" : "") : `[SetUp "1"]\n[FEN "${this.root.fen}"]\n\n`);
    return `${header}${renderSequence(this.root, true)} *`.trim();
  }
}
export * from "./profile.js";
export * from "./explain.js";
