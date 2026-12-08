import { describe, expect, it } from "vitest";
import { errorMotif, weakSpots } from "./motifs.js";

describe("errorMotif", () => {
  it("sees a missed mate in one", () => {
    // Back rank: Re8 mates
    expect(errorMotif("6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 30", "e1e8", "g2g3")).toBe("missedMate");
  });
  it("sees a missed knight fork", () => {
    // Nc7+ forks king e8 and rook a8
    expect(errorMotif("r3k3/8/8/1N6/8/8/8/4K3 w - - 0 30", "b5c7", "e1e2")).toBe("missedFork");
  });
  it("sees a free piece not taken", () => {
    expect(errorMotif("4k3/8/8/3q4/8/8/3R4/4K3 w - - 0 30", "d2d5", "e1f1")).toBe("missedCapture");
  });
  it("sees a piece left hanging", () => {
    // The queen goes where the pawn takes it
    expect(errorMotif("4k3/8/2p5/8/8/8/8/3QK3 w - - 0 30", "d1d2", "d1d5")).toBe("hungPiece");
  });
  it("sees a mate allowed", () => {
    expect(errorMotif("r5k1/5ppp/8/8/3N4/8/5PPP/6K1 w - - 0 30", "h2h3", "d4f5")).toBe("allowedMate");
  });
  it("ranks weak spots, other last", () => {
    const w = weakSpots(["other", "other", "other", "missedFork", "hungPiece", "hungPiece"]);
    expect(w.map((x) => x.motif)).toEqual(["hungPiece", "missedFork", "other"]);
  });
});

import { GameTree } from "./index.js";
describe("variants", () => {
  it("king of the hill ends when the king reaches the centre", () => {
    const t = new GameTree("4k3/8/8/8/8/4K3/8/8 w - - 0 1", "kingofthehill");
    t.playUci("e3e4");
    expect(t.getStatus().variantWinner).toBe("white");
    expect(t.getStatus().isGameOver).toBe(true);
  });
  it("three-check ends on the third check", () => {
    const t = new GameTree("4k3/8/8/8/8/8/8/4KQ2 w - - 1+3 0 1", "3check");
    t.playUci("f1f7");
    expect(t.getStatus().variantWinner).toBe("white");
  });
  it("horde starts and plays", () => {
    const t = new GameTree("rnbqkbnr/pppppppp/8/1PP2PP1/PPPPPPPP/PPPPPPPP/PPPPPPPP/PPPPPPPP w kq - 0 1", "horde");
    expect(t.playUci("e4e5")).not.toBeNull();
    expect(t.toPgn()).toContain('[Variant "Horde"]');
  });
});

import { variantOfPgn, VARIANTS } from "./index.js";
describe("variant games in the analysis", () => {
  it("replays a Horde PGN with its rules", () => {
    const g = new GameTree(VARIANTS.horde.fen, "horde");
    g.playUci("e4e5");
    g.playUci("d7d6");
    const pgn = g.toPgn();
    const v = variantOfPgn(pgn);
    expect(v).toBe("horde");
    const back = new GameTree(VARIANTS[v].fen, v);
    expect(back.loadPgnMoves(pgn)).toBe(2);
    expect(variantOfPgn('[Variant "Three-check"]')).toBe("3check");
  });
});
