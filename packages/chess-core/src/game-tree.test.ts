import { describe, expect, it } from "vitest";
import {
  buildFrenchMoveComment,
  gameAccuracy,
  classifyWinPercentDrop,
  computeMoveAccuracy,
  cpToWinPercent,
  describeMove,
  describePosition,
  detectOpening,
  evalInWords,
  findCoachErrors,
  frenchSan,
  INITIAL_FEN,
  parseUciAnalysis,
  positionFacts,
  extractPgnClockSeconds,
  GameTree,
  getMaterialSummary,
  isPromotionMove,
  parsePgnHeaders,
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

  it("detects ECO openings, material balance, PGN headers/clocks, and pawn promotion", () => {
    const opening = detectOpening(["e4", "e5", "Nf3", "Nc6", "Bb5", "Nf6"]);
    expect(opening?.eco).toBe("C65");
    expect(opening?.name).toContain("Berlinoise");

    const samplePgn = `[White "Magnus"]\n[Black "Hikaru"]\n[Result "1-0"]\n1. e4 {[%clk 0:03:00]} d5 {[%clk 0:02:58.5]} 2. exd5 1-0`;
    const headers = parsePgnHeaders(samplePgn);
    expect(headers.white).toBe("Magnus");
    expect(headers.black).toBe("Hikaru");
    const clocks = extractPgnClockSeconds(samplePgn);
    expect(clocks).toEqual([180, 178.5]);

    const tree = new GameTree();
    tree.loadPgnMoves("1. e4 d5 2. exd5");
    const mat = getMaterialSummary(tree.current.fen);
    expect(mat.netWhite).toBe(1);
    expect(mat.capturedByWhite).toContain("pawn");

    expect(isPromotionMove("8/P7/8/8/8/8/8/4K2k w - - 0 1", "a7", "a8")).toBe(true);
  });

  it("proves mathematically that Aggressive, Defensive, and Grinder playstyles select distinct moves", () => {
    // Open central position where White can:
    // 1) Qxd8+ (d1d8: trades Queens immediately -> Grinder favorite!)
    // 2) O-O   (e1g1: castles King to safety -> Defensive favorite!)
    // 3) Qh5   (d1h5: advances Queen deep toward Black's King without trading -> Aggressive favorite!)
    const fen = "rnbqkbnr/ppp2ppp/8/8/4P3/5N2/PPP2PPP/RNBQK2R w KQkq - 0 4";
    const candidates = [
      { uci: "d1d8", evalCpMover: 35 }, // Queen trade Qxd8+
      { uci: "e1g1", evalCpMover: 35 }, // Castling O-O
      { uci: "b1c3", evalCpMover: 32 }, // Quiet knight development
    ];

    const defensiveChoice = selectStyledMove(
      fen,
      candidates,
      { engine: "maia2", elo: 1800, adaptive: false, playstyle: "defensive" },
      true,
    );
    expect(defensiveChoice?.san).toBe("O-O");

    const grinderChoice = selectStyledMove(
      fen,
      candidates,
      { engine: "maia2", elo: 1800, adaptive: false, playstyle: "grinder" },
      true,
    );
    expect(grinderChoice?.san).toContain("Qxd8");

    // Tactical attack choice: Bb5+ check vs O-O castling
    const fenAttack = "rnbqkbnr/pppp1ppp/8/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 3";
    const attackCands = [
      { uci: "e1g1", evalCpMover: 30 }, // O-O safe castle
      { uci: "c4f7", evalCpMover: 10 }, // Bxf7+! Aggressive sacrifice check on King
    ];
    const aggressiveChoice = selectStyledMove(
      fenAttack,
      attackCands,
      { engine: "maia2", elo: 1400, adaptive: false, playstyle: "aggressive" },
      true,
    );
    const solidChoice = selectStyledMove(
      fenAttack,
      attackCands,
      { engine: "maia2", elo: 1400, adaptive: false, playstyle: "defensive" },
      true,
    );
    expect(aggressiveChoice?.san).toBe("Bxf7+");
    expect(solidChoice?.san).toBe("O-O");
  });

  it("loads PGNs with NAGs, suffixes, nested variations and a custom FEN", () => {
    const tree = new GameTree();
    expect(tree.loadPgnMoves("1. e4?! $6 {x} (1. d4 (1. c4 c5) d5) 1... e5 2. Nf3! 1-0")).toBe(3);

    const custom = new GameTree("4k3/8/8/8/8/8/4P3/4K3 b - - 0 1");
    custom.playSan("Kd7");
    const reloaded = new GameTree();
    expect(reloaded.loadPgnMoves(custom.toPgn())).toBe(1);
    expect(reloaded.current.fen).toBe(custom.current.fen);
  });

  it("computes verified facts and catches false coach claims", () => {
    // White knight c7 forks king e8 and rook a8
    const fork = positionFacts("r3k3/2N5/8/8/8/8/8/4K3 b - - 0 30", "black").join(" ");
    expect(fork).toContain("Fourchette adverse : cavalier c7");
    expect(fork).toContain("tour a8");
    // Black knight e6... pinned on its king by rook e1
    const pin = positionFacts("4k3/8/4n3/8/8/8/8/K3R3 b - - 0 30", "black").join(" ");
    expect(pin).toContain("clouée sur son roi : cavalier e6 (par tour e1)");

    const moves = [{ fenBefore: INITIAL_FEN, uci: "g1f3" }];
    expect(findCoachErrors("Développe le cavalier en f3, ton fou f1 suivra.", INITIAL_FEN, moves)).toEqual([]);
    expect(findCoachErrors("Joue d1-d4 avec le fou en c5.", INITIAL_FEN, moves)).toEqual(["fou c5", "d1-d4"]);
  });

  it("parses raw UCI output", () => {
    const { lines } = parseUciAnalysis("4k3/8/8/8/8/8/8/K3R3 b - - 0 30", [
      "info depth 5 multipv 1 score cp -120 nodes 1 pv e8d7 a1b1",
    ]);
    expect(lines[0]?.evalCpWhite).toBe(120);
    expect(lines[0]?.bestUci).toBe("e8d7");
  });

  it("computes accuracy % and readable French review comments", () => {
    const even = cpToWinPercent(0);
    const blunderAfter = cpToWinPercent(-400);
    expect(classifyWinPercentDrop(even, blunderAfter)).toBe("blunder");
    expect(computeMoveAccuracy(50, 50)).toBeCloseTo(100, 0);
    expect(computeMoveAccuracy(50, 10)).toBeLessThan(30);

    const fen = "r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 3";
    expect(describeMove(fen, "b5c6")).toBe("Le fou b5 prend le cavalier en c6");
    expect(describeMove(fen, "e1g1")).toBe("Petit roque");
    expect(describeMove("8/P7/8/8/8/8/8/4K2k w - - 0 1", "a7a8q")).toContain("devient une dame");
    expect(frenchSan("Nxf7+")).toBe("Cxf7+");
    expect(evalInWords(-400, null)).toBe("avantage décisif aux Noirs");
    expect(describePosition(fen)).toContain("fou c1 b5");

    const comment = buildFrenchMoveComment({
      classification: "blunder",
      isEngineBest: false,
      bestText: describeMove(fen, "b5c6"),
      evalBeforeWhiteCp: 30,
      mateBefore: null,
      evalAfterWhiteCp: -350,
      mateAfter: null,
    });
    expect(comment).toContain("avantage décisif aux Noirs");
    expect(comment).toContain("fou b5 prend");
  });
});

describe("automatic draws", () => {
  it("ends the game on the third repetition", () => {
    const tree = new GameTree();
    const shuffle = ["g1f3", "g8f6", "f3g1", "f6g8"];
    for (const uci of shuffle) tree.playUci(uci);
    expect(tree.getStatus().isGameOver).toBe(false); // second time
    for (const uci of shuffle) tree.playUci(uci);
    const status = tree.getStatus();
    expect(status.isThreefoldRepetition).toBe(true);
    expect(status.isGameOver).toBe(true);
  });

  it("ends the game after 50 moves without capture or pawn move", () => {
    const status = new GameTree("4k3/8/8/8/8/8/8/R3K3 w - - 100 80").getStatus();
    expect(status.isFiftyMoves).toBe(true);
    expect(status.isGameOver).toBe(true);
    expect(new GameTree("4k3/8/8/8/8/8/8/R3K3 w - - 99 80").getStatus().isGameOver).toBe(false);
  });
});

describe("game accuracy", () => {
  it("a few blunders weigh much more than in a plain average", () => {
    const accs = [100, 100, 100, 100, 5, 100, 100, 100, 3, 100];
    const movers = accs.map((_, i) => (i % 2 === 0 ? "white" : "black") as const);
    const wins = [50, 52, 51, 53, 52, 85, 84, 86, 85, 99, 99];
    const r = gameAccuracy(wins, accs, movers);
    // Plain average for White would be 81: the blunder must cost far more
    expect(r.white).toBeLessThan(65);
    expect(gameAccuracy(wins, accs.map(() => 100), movers).white).toBe(100);
  });
});

import { premoveDests } from "./premove.js";
describe("premoveDests", () => {
  const likely = (fen: string, sq: string) => {
    const { dests, unlikely } = premoveDests(fen, "white");
    return (dests.get(sq) ?? []).filter((t) => !unlikely.get(sq)?.has(t)).sort();
  };
  it("accepte les deux diagonales d'un pion, et signale celle qui est vide", () => {
    // Pion blanc e4, pièce noire en d5, f5 vide
    const fen = "4k3/8/8/3p4/4P3/8/8/4K3 w - - 0 1";
    expect(premoveDests(fen, "white").dests.get("e4")?.sort()).toEqual(["d5", "e5", "f5"]);
    expect(likely(fen, "e4")).toEqual(["d5", "e5"]);
  });
  it("accepte de reprendre sur une pièce à soi, sans la montrer comme à portée", () => {
    const fen = "4k3/8/2n5/4P3/8/5N2/8/4K3 b - - 0 1";
    expect(premoveDests(fen, "white").dests.get("f3")).toContain("e5");
    expect(likely(fen, "f3")).not.toContain("e5");
  });
  it("traverse les pièces qui peuvent partir", () => {
    const fen = "4k3/8/8/8/3n4/8/8/3QK3 b - - 0 1";
    expect(premoveDests(fen, "white").dests.get("d1")).toContain("d8");
    expect(likely(fen, "d1")).toContain("d4");
    expect(likely(fen, "d1")).not.toContain("d5");
  });
  it("accepte d'avancer un pion bloqué, et le double pas depuis sa rangée", () => {
    expect(premoveDests("4k3/8/8/4p3/4P3/8/8/4K3 b - - 0 1", "white").dests.get("e4")).toContain("e5");
    expect(premoveDests("4k3/8/8/8/8/4p3/4P3/4K3 b - - 0 1", "white").dests.get("e2")).toContain("e4");
  });
  it("n'offre le roque que s'il est encore permis", () => {
    expect(premoveDests("4k3/8/8/8/8/8/8/4K2R b K - 0 1", "white").dests.get("e1")).toContain("g1");
    expect(premoveDests("4k3/8/8/8/8/8/8/4K2R b - - 0 1", "white").dests.get("e1")).not.toContain("g1");
  });
});
