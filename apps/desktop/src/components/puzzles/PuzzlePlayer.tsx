import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Eye, Lightbulb } from "lucide-react";
import { GameTree } from "@gambitlab/chess-core";
import type { PuzzleData } from "@gambitlab/protocol";
import { Board2D, type BoardArrowShape, type BoardTheme } from "../Board2D";
import { NyxSays, nyxLine } from "./Nyx";

export interface BoardLook {
  theme: BoardTheme;
  coordinates: boolean;
  showDests: boolean;
  highlightLastMove: boolean;
  animationMs: number;
  autoQueen: boolean;
}

/** Castling written king onto rook (e1h1) and king two squares (e1g1) are the same move */
const CASTLE: Record<string, string> = { e1h1: "e1g1", e1a1: "e1c1", e8h8: "e8g8", e8a8: "e8c8" };
const sameMove = (a: string, b: string) => a === b || CASTLE[a] === b || CASTLE[b] === a;

type Phase = "intro" | "play" | "wrong" | "solved" | "shown";

/**
 * One puzzle on a board. The opponent's move is played first; then the player finds the line,
 * the opponent answering each right move. A wrong move counts as a miss (reported once), and the
 * player may try again or see the solution. `onResult` is called once per puzzle, `onDone` when
 * the line has been played to the end.
 */
export function PuzzlePlayer({
  puzzle,
  look,
  hints = true,
  autoNext = false,
  maxTries,
  onResult,
  onDone,
  actions,
  top,
  source,
}: {
  /** Where the puzzle comes from (replaces the Lichess line) */
  source?: string;
  /** Shown at the top of the side panel (mode switcher, stats) */
  top?: ReactNode;
  /** Shown under Nyx (rating change, "next puzzle") */
  actions?: ReactNode;
  puzzle: PuzzleData;
  look: BoardLook;
  /** Hints and the solution are allowed (not in timed series) */
  hints?: boolean;
  /** Timed series: a miss ends the puzzle at once */
  autoNext?: boolean;
  /** Daily set: after this many wrong moves the solution is shown */
  maxTries?: number;
  onResult: (success: boolean, hintUsed: boolean) => void;
  onDone: (success: boolean) => void;
}) {
  const tree = useRef(new GameTree(puzzle.fen));
  const [, setTick] = useState(0);
  const bump = () => setTick((n) => n + 1);
  const [step, setStep] = useState(1);
  const [phase, setPhase] = useState<Phase>("intro");
  const [hintSquare, setHintSquare] = useState<string | null>(null);
  const reported = useRef<boolean | null>(null);
  const hintUsed = useRef(false);
  const [line, setLine] = useState(() => nyxLine("start"));
  const [misses, setMisses] = useState(0);
  const timers = useRef<number[]>([]);
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  // The side the player plays: the one to move after the opponent's first move
  const playerColor = useMemo<"white" | "black">(() => (puzzle.fen.split(" ")[1] === "w" ? "black" : "white"), [puzzle.fen]);

  const report = useCallback(
    (success: boolean) => {
      if (reported.current !== null) return;
      reported.current = success;
      onResult(success, hintUsed.current);
    },
    [onResult],
  );

  // A new puzzle: reset, then play the opponent's move
  useEffect(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    tree.current = new GameTree(puzzle.fen);
    reported.current = null;
    hintUsed.current = false;
    setStep(1);
    setMisses(0);
    setHintSquare(null);
    setPhase("intro");
    setLine(nyxLine("start"));
    bump();
    later(() => {
      tree.current.playUci(puzzle.moves[0]!);
      setPhase("play");
      bump();
    }, 650);
    return () => timers.current.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [puzzle.id]);

  const finish = (success: boolean) => {
    setPhase(success ? "solved" : "shown");
    onDone(success);
  };

  const onMove = (uci: string) => {
    if (phase !== "play" && phase !== "wrong") return;
    const expected = puzzle.moves[step]!;
    // Any mate on the last move is right too
    const probe = new GameTree(tree.current.current.fen);
    const mates = probe.playUci(uci) !== null && probe.getStatus().isCheckmate;
    if (sameMove(uci, expected) || mates) {
      tree.current.playUci(mates && !sameMove(uci, expected) ? uci : expected);
      setHintSquare(null);
      bump();
      const next = step + 1;
      if (next >= puzzle.moves.length || mates) {
        const clean = reported.current === null;
        report(true);
        setLine(nyxLine(clean ? (hintUsed.current ? "solvedHint" : "solved") : "solvedLate"));
        finish(clean && !hintUsed.current);
        return;
      }
      setPhase("play");
      setLine(nyxLine("good"));
      later(() => {
        tree.current.playUci(puzzle.moves[next]!);
        setStep(next + 1);
        bump();
      }, 420);
      return;
    }
    // Wrong: shown for a moment, then taken back
    report(false);
    setLine(nyxLine("wrong"));
    const used = misses + 1;
    setMisses(used);
    const out = autoNext || (maxTries !== undefined && used >= maxTries);
    const after = () => {
      if (autoNext) finish(false);
      else if (out) showSolution();
      else setPhase("wrong");
    };
    if (tree.current.playUci(uci)) {
      bump();
      later(() => {
        tree.current.goBack();
        bump();
        after();
      }, 550);
    } else after();
  };

  const showHint = () => {
    hintUsed.current = true;
    setHintSquare(puzzle.moves[step]!.slice(0, 2));
    setLine(nyxLine("hint"));
  };

  const showSolution = () => {
    report(false);
    setLine(nyxLine("solution"));
    setPhase("shown");
    let i = step;
    const playNext = () => {
      if (i >= puzzle.moves.length) {
        onDone(false);
        return;
      }
      tree.current.playUci(puzzle.moves[i]!);
      i++;
      bump();
      later(playNext, 700);
    };
    playNext();
  };

  const node = tree.current.current;
  const status = tree.current.getStatus();
  const lastMove: [string, string] | undefined = node.uci ? [node.uci.slice(0, 2), node.uci.slice(2, 4)] : undefined;
  const canMove = (phase === "play" || phase === "wrong") && status.turn === playerColor;
  const shapes: BoardArrowShape[] = hintSquare ? [{ orig: hintSquare, brush: "green" }] : [];

  return (
    // Stacked: what to train, the board, then what to do. On a large screen the board has its own column.
    <div className="puzzle grid grid-cols-[minmax(0,1fr)] justify-center justify-items-center gap-y-1.5 lg:justify-items-stretch lg:gap-x-5 lg:gap-y-3 lg:grid-cols-[auto_20rem] lg:grid-rows-[auto_1fr]">
      <div className="puzzle-top lg:col-start-2">{top}</div>
      <div className="lg:col-start-1 lg:row-start-1 lg:row-span-2">
        <Board2D
          fen={node.fen}
          turnColor={status.turn}
          movableColor={canMove ? playerColor : "none"}
          orientation={playerColor}
          dests={canMove ? tree.current.getLegalDests() : new Map()}
          lastMove={lastMove}
          isCheck={status.isCheck}
          theme={look.theme}
          coordinates={look.coordinates}
          showDests={look.showDests}
          highlightLastMove={look.highlightLastMove}
          animationMs={look.animationMs}
          autoQueen={look.autoQueen}
          autoShapes={shapes}
          onMove={onMove}
        />
      </div>
      <div className="space-y-1.5 lg:space-y-3 w-full lg:col-start-2">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-sm text-zinc-300">
            {phase === "intro" ? "L'adversaire joue..." : `Les ${playerColor === "white" ? "blancs" : "noirs"} jouent et gagnent.`}
          </p>
          {maxTries !== undefined && (phase === "play" || phase === "wrong") && (
            <p className="shrink-0 text-xs text-zinc-400">
              Essais : <strong className="text-white tabular-nums">{Math.max(0, maxTries - misses)}</strong> sur {maxTries}
            </p>
          )}
        </div>
        <NyxSays line={line} />
        {hints && (phase === "play" || phase === "wrong") && (
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={showHint} className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-sm font-semibold text-zinc-100">
              <Lightbulb className="w-4 h-4 text-amber-400" /> Un indice
            </button>
            <button type="button" onClick={showSolution} className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-sm font-semibold text-zinc-100">
              <Eye className="w-4 h-4 text-amber-400" /> La solution
            </button>
          </div>
        )}
        {actions}
        <p className="text-xs text-zinc-500">
          {source ?? `Problème ${puzzle.id} · niveau ${puzzle.rating} · tiré de la base libre de Lichess`}
        </p>
      </div>
    </div>
  );
}
