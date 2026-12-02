import { describe, expect, it } from "vitest";
import { classifyWinPercentDrop, cpToWinPercent, GameTree } from "./index.js";

describe("GameTree & Chess Core", () => {
  it("plays mainline moves and branches non-destructively on historical positions", () => {
    const tree = new GameTree();
    expect(tree.playSan("e4")?.san).toBe("e4");
    expect(tree.playSan("e5")?.san).toBe("e5");
    expect(tree.playSan("Nf3")?.san).toBe("Nf3");

    // Step back to 1. e4 and test Sicilian Defense ("What if Black played 1... c5?")
    tree.goBack(); // before Nf3 (after e5)
    tree.goBack(); // after 1. e4
    const sicilian = tree.playSan("c5");
    expect(sicilian?.san).toBe("c5");

    // Verify 1... e5 is still intact as mainline and 1... c5 is stored as a variation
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

  it("classifies centipawn drops accurately", () => {
    const even = cpToWinPercent(0);
    const blunderAfter = cpToWinPercent(-400);
    expect(even).toBeCloseTo(50, 1);
    expect(classifyWinPercentDrop(even, blunderAfter)).toBe("blunder");
    expect(classifyWinPercentDrop(55, 54)).toBe("best");
  });
});
