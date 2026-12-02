import { Chess } from "chessops/chess";
import { chessgroundDests } from "chessops/compat";
import { INITIAL_FEN, makeFen, parseFen } from "chessops/fen";
import { makeSan, parseSan } from "chessops/san";
import { makeUci, parseUci } from "chessops/util";
import type { MoveClassification } from "@gambitlab/protocol";

export { INITIAL_FEN };

export interface GameNode {
  id: string;
  parentId: string | null;
  ply: number;
  san: string | null;
  uci: string | null;
  fen: string;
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
  isGameOver: boolean;
}

/**
 * Lichess official centipawn-to-winning-chance curve [0..100]
 */
export function cpToWinPercent(cp: number): number {
  const clamped = Math.max(-1500, Math.min(1500, cp));
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * clamped)) - 1);
}

export function classifyWinPercentDrop(winBefore: number, winAfter: number): MoveClassification {
  const drop = Math.max(0, winBefore - winAfter);
  if (drop <= 2) return "best";
  if (drop <= 5) return "good";
  if (drop <= 10) return "inaccuracy";
  if (drop <= 20) return "mistake";
  return "blunder";
}

function positionFromFen(fen: string): Chess {
  const setup = parseFen(fen);
  if (setup.isErr) {
    throw new Error(`FEN invalide : ${fen}`);
  }
  const pos = Chess.fromSetup(setup.value);
  if (pos.isErr) {
    throw new Error(`Position illégale : ${fen}`);
  }
  return pos.value;
}

/**
 * GameTree manages a complete chess game with unlimited variation branching,
 * enabling non-destructive "What if?" analysis on any historical or imported game.
 */
export class GameTree {
  private nodes = new Map<string, GameNode>();
  private rootId: string;
  private currentId: string;
  private nextSeq = 1;

  constructor(initialFen: string = INITIAL_FEN) {
    // Validate FEN upfront
    positionFromFen(initialFen);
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

  getAllNodes(): ReadonlyMap<string, GameNode> {
    return this.nodes;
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
    const pos = positionFromFen(this.current.fen);
    return chessgroundDests(pos) as unknown as Map<string, string[]>;
  }

  getStatus(): GameStatus {
    const pos = positionFromFen(this.current.fen);
    return {
      turn: pos.turn,
      isCheck: pos.isCheck(),
      isCheckmate: pos.isCheckmate(),
      isStalemate: pos.isStalemate(),
      isInsufficientMaterial: pos.isInsufficientMaterial(),
      isGameOver: pos.isEnd(),
    };
  }

  /**
   * Plays a UCI move (e.g. "e2e4", "e7e8q") from the current node.
   * If that move already exists among children, navigates to it;
   * otherwise creates a new branch (mainline if first child, variation otherwise).
   */
  playUci(uci: string): GameNode | null {
    const move = parseUci(uci);
    if (!move) return null;

    const pos = positionFromFen(this.current.fen);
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
    pos.play(move);
    const nextFen = makeFen(pos.toSetup());

    const nodeId = `n${this.nextSeq++}`;
    const nextNode: GameNode = {
      id: nodeId,
      parentId: this.current.id,
      ply: this.current.ply + 1,
      san,
      uci: normalizedUci,
      fen: nextFen,
      children: [],
    };
    this.nodes.set(nodeId, nextNode);
    this.current.children.push(nodeId);
    this.currentId = nodeId;
    return nextNode;
  }

  /**
   * Plays a SAN move (e.g. "Nf3", "O-O", "exd5") from the current node.
   */
  playSan(sanInput: string): GameNode | null {
    const pos = positionFromFen(this.current.fen);
    const cleaned = sanInput.trim().replace(/[+#?!]+$/g, (m) => (m.includes("+") || m.includes("#") ? m : ""));
    const move = parseSan(pos, cleaned) ?? parseSan(pos, sanInput.trim());
    if (!move || !pos.isLegal(move)) return null;
    return this.playUci(makeUci(move));
  }

  setComment(nodeId: string, comment: string): void {
    const node = this.nodes.get(nodeId);
    if (node) {
      node.comment = comment.trim() || undefined;
    }
  }

  promoteVariation(nodeId: string): boolean {
    const node = this.nodes.get(nodeId);
    if (!node?.parentId) return false;
    const parent = this.nodes.get(node.parentId);
    if (!parent) return false;
    const idx = parent.children.indexOf(nodeId);
    if (idx <= 0) return false;
    parent.children.splice(idx, 1);
    parent.children.unshift(nodeId);
    return true;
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

  /**
   * Imports a whitespace-separated SAN or PGN movetext sequence into the tree.
   */
  loadPgnMoves(pgnText: string): number {
    // Strip PGN headers [...], comments {...}, and result markers
    const stripped = pgnText
      .replace(/\[[^\]]*\]/g, " ")
      .replace(/\{[^}]*\}/g, " ")
      .replace(/\([^)]*\)/g, " ")
      .replace(/\b(1-0|0-1|1\/2-1\/2|\*)\b/g, " ")
      .replace(/\d+\.(\.\.)?/g, " ");

    const tokens = stripped
      .split(/\s+/)
      .map((t) => t.trim())
      .filter(Boolean);

    let applied = 0;
    for (const tok of tokens) {
      if (this.playSan(tok)) {
        applied++;
      } else {
        break;
      }
    }
    return applied;
  }

  /**
   * Serializes the full GameTree (including recursive variations & comments) to standard PGN movetext.
   */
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
    return `${renderSequence(this.root, true)} *`.trim();
  }
}
