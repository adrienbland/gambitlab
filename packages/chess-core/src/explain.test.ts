import { describe, expect, it } from "vitest";
import { explainMove } from "./explain.js";

const base = { isEngineBest: false, evalBeforeWhiteCp: 0, mateBefore: null, evalAfterWhiteCp: 0, mateAfter: null, ply: 1 };
const say = (x: Parameters<typeof explainMove>[0]) => {
  const t = explainMove(x);
  console.log(`${x.classification.padEnd(10)} ${t}`);
  return t;
};

describe("commentaires de la revue", () => {
  it("dit pourquoi un coup perd : mat laissé", () => {
    // 1.e4 e5 2.Qh5 Nc6 3.Bc4, puis 3...Nf6?? et 4.Qxf7#
    const t = say({ ...base, fenBefore: "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3", played: "g8f6", best: "g7g6", reply: "h5f7", classification: "blunder", evalAfterWhiteCp: 10000, mateAfter: 1 });
    expect(t).toMatch(/mat/);
  });
  it("dit pourquoi un coup perd : pièce posée en prise", () => {
    // Le cavalier va en d5 où le pion e6... : Nc3-d5 attaqué par e6
    const t = say({ ...base, fenBefore: "r1bqkb1r/pppp1ppp/2n1pn2/8/3P4/2N2N2/PPP1PPPP/R1BQKB1R w KQkq - 0 4", played: "c3b5", best: "e2e4", reply: "a7a6", classification: "inaccuracy" });
    expect(t.length).toBeGreaterThan(10);
    const t2 = say({ ...base, fenBefore: "rnbqkbnr/ppp2ppp/4p3/3p4/3P4/2N5/PPP1PPPP/R1BQKBNR w KQkq - 0 3", played: "c3b5", best: "e2e4", reply: "a7a6", classification: "mistake", evalBeforeWhiteCp: 60, evalAfterWhiteCp: -90 });
    expect(t2.length).toBeGreaterThan(10);
    const t3 = say({ ...base, fenBefore: "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 0 2", played: "f3g5", best: "b1c3", reply: "d8g5", classification: "blunder" });
    expect(t3).toMatch(/g5/);
  });
  it("dit ce qui était à gagner : fourchette ratée", () => {
    // Cavalier e5 peut aller en f7 : fourchette dame d8 / tour h8
    const t = say({ ...base, fenBefore: "rnbqk2r/pppp1ppp/5n2/2b1N3/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq - 0 5", played: "d2d3", best: "e5f7", reply: "e8g8", classification: "mistake" });
    expect(t).toMatch(/à la fois|attaquait/);
  });
  it("varie les bons coups et dit ce qu'ils font", () => {
    const out = new Set<string>();
    for (let ply = 1; ply <= 6; ply++) out.add(say({ ...base, ply, fenBefore: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1", played: "g8f6", best: "g8f6", reply: null, classification: "best", isEngineBest: true }));
    expect(out.size).toBeGreaterThan(1);
    say({ ...base, fenBefore: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3", played: "f1b5", best: "f1b5", reply: null, classification: "book" });
    say({ ...base, fenBefore: "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4", played: "e1g1", best: "e1g1", reply: null, classification: "best" });
  });
});
