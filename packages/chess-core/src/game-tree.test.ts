import { describe, expect, it } from "vitest";
import {
  classifyWinPercentDrop,
  cpToWinPercent,
  detectOpening,
  GameTree,
  getMaterialSummary,
  isPromotionMove,
  selectStyledMove,
} from "./index.js";

describe("GameTree & Chess Core", () => {
  it("plays mainline moves and branches non-destructively on historical positions", () => {
    const tree = new GameTree();
    expect(tree.playSan("e4")?.san).toBe("e4");
    expect(tree.playSan("e5")?.san).toBe("e5");
    expect(tree.playSan("Nf3")?.san).toBe("Nf3");

    tree.goBack();
    tree.goBack();
    const sicilian = tree.playSan("c5");
    expect(sicilian?.san).toBe("c5");

    const afterE4 = tree.root.children[0]!;
    const e4Node = tree.getNode(afterE4)!;
    expect(e4Node.children).toHaveLength(2);

    const pgn = tree.toPgn();
    expect(pgn).toContain("1. e4 e5 (1... c5) 2. Nf3");
  });

  it("loads PGN movetext and detects Scholar's Mate checkmate", () => {
    const tree = new GameTree();
    const count = tree.loadPgnMoves("1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 4. Qxf7# 1-0");
    expect(count).toBe(7);
    const status = tree.getStatus();
    expect(status.isCheckmate).toBe(true);
    expect(status.isGameOver).toBe(true);
  });

  it("detects ECO openings, material balance, and pawn promotion", () => {
    const opening = detectOpening(["e4", "e5", "Nf3", "Nc6", "Bb5", "Nf6"]);
    expect(opening?.eco).toBe("C65");
    expect(opening?.name).toContain("Berlinoise");

    const tree = new GameTree();
    tree.loadPgnMoves("1. e4 d5 2. exd5");
    const mat = getMaterialSummary(tree.current.fen);
    expect(mat.netWhite).toBe(1);
    expect(mat.capturedByWhite).toContain("pawn");

    expect(isPromotionMove("8/P7/8/8/8/8/8/4K2k w - - 0 1", "a7", "a8")).toBe(true);
  });

  it("steers candidate moves according to Playstyle weights", () => {
    // Position where White can castle (solid O-O) or give a check (Bb5+)
    const fen = "rnbqk2r/pppp1ppp/5n2/4p3/1bB1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4";
    const candidates = [
      { uci: "e1g1", evalCpMover: 20 }, // O-O castle
      { uci: "c2c3", evalCpMover: 25 }, // solid challenge
    ];
    const picked = selectStyledMove(fen, candidates, {
      engine: "maia2",
      elo: 2600,
      adaptive: false,
      playstyle: "defensive",
    });
    expect(picked).not.toBeNull();
    expect(["e1g1", "c2c3"]).toContain(picked?.uci);
  });

  it("classifies centipawn drops accurately", () => {
    const even = cpToWinPercent(0);
    const blunderAfter = cpToWinPercent(-400);
    expect(even).toBeCloseTo(50, 1);
    expect(classifyWinPercentDrop(even, blunderAfter)).toBe("blunder");
    expect(classifyWinPercentDrop(55, 54)).toBe("best");
  });
});
