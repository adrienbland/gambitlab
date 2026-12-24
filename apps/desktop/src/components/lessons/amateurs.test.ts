import { describe, expect, it } from "vitest";
import { GameTree, INITIAL_FEN } from "@gambitlab/chess-core";
import { amateurMoves, drawMove, parseMoves } from "./amateurs";

describe("coups des vrais joueurs", () => {
  it("connaît le début de partie et ne donne que des coups légaux", async () => {
    const tree = new GameTree();
    const first = await amateurMoves(INITIAL_FEN);
    expect(first[0]?.uci).toBe("e2e4");
    let seen = 0;
    for (let i = 0; i < 12; i++) {
      const moves = await amateurMoves(tree.current.fen);
      if (!moves.length) break;
      for (const m of moves) expect(new GameTree(tree.current.fen).playUci(m.uci), `${m.uci} ${tree.current.fen}`).not.toBeNull();
      tree.playUci(moves[0]!.uci);
      seen++;
    }
    expect(seen).toBeGreaterThan(5);
  });
  it("tire selon la fréquence et ignore ce qui est illégal", () => {
    const moves = parseMoves("e7e5 60 c7c5 30 a7a6 10");
    expect(drawMove(moves, () => true, () => 0)?.uci).toBe("e7e5");
    expect(drawMove(moves, () => true, () => 0.65)?.uci).toBe("c7c5");
    expect(drawMove(moves, (u) => u === "a7a6", () => 0.5)?.uci).toBe("a7a6");
    expect(drawMove([], () => true)).toBeNull();
    expect(parseMoves(undefined)).toEqual([]);
  });
});
