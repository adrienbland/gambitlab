import { describe, expect, it } from "vitest";
import { effectsOf, keyOf, pictureOf, type LitGame } from "./lights";

const game = (more: Partial<LitGame> = {}): LitGame => ({
  id: "a", mine: "white", fen: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2", sans: ["e4", "e5"], uci: "e7e5", time: () => null, result: null, ...more,
});

describe("lumières du clavier", () => {
  it("pose l'échiquier sur les lettres, vu du côté du joueur", () => {
    expect([keyOf("a8", "white"), keyOf("h1", "white"), keyOf("e4", "white"), keyOf("e5", "white")]).toEqual(["Digit1", "Comma", "KeyG", "KeyT"]);
    expect([keyOf("h1", "black"), keyOf("a8", "black")]).toEqual(["Digit1", "Comma"]);
  });
  it("montre le dernier coup, le tour et le temps", () => {
    const p = pictureOf(game({ time: () => 0.5 }));
    expect(p.keys.KeyT).toBe("#ffa800");
    expect(p.keys.Space).toBe("#00ff50");
    expect(p.keys.F6).not.toBe("#000000");
    expect(p.keys.F7).toBe("#000000");
    expect(pictureOf(game({ mine: "black" })).keys.Space).toBe("#000000");
    expect(pictureOf(game()).keys.F1).toBeUndefined();
  });
  it("allume le roi en échec", () => {
    const p = pictureOf(game({ mine: "black", fen: "rnbqkbnr/ppppp2p/8/5ppQ/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 3", sans: ["Qh5+"], uci: "d1h5" }));
    expect(p.keys[keyOf("e8", "black")]).toBe("#ff0018");
  });
  it("dit ce qui vient d'arriver, une fois", () => {
    const was = game({ sans: ["e4"], uci: "e2e4" });
    expect(effectsOf(null, was)).toHaveLength(1);
    expect(effectsOf(was, game())).toEqual([{ wave: { color: "#ffd9a0", ms: 600, from: "KeyT" } }]);
    expect(effectsOf(game(), game())).toEqual([]);
    expect(effectsOf(game(), game({ result: "win" }))).toHaveLength(3);
    // Opened again once finished: nothing to celebrate
    expect(effectsOf(null, game({ result: "win" }))).toEqual([]);
  });
});
