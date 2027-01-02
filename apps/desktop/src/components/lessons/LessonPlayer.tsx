import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Lightbulb, RotateCcw, X } from "lucide-react";
import { GameTree, INITIAL_FEN } from "@gambitlab/chess-core";
import { soundEngine } from "../../audio/sounds";
import { fetchBotMove } from "../../bridge/engine";
import { Board2D, type BoardArrowShape } from "../Board2D";
import type { BoardLook } from "../puzzles/PuzzlePlayer";
import { amateurMoves, drawMove } from "./amateurs";
import { AureleSays } from "./Aurele";
import { aureleLine, type AureleLine } from "./aureleArt";
import { alternatives, lastPlayerIndex, meetsAccept, sameMove, stepFens, stepHistories } from "./engine";
import { applyFree, boardFen, freeDests, parseBoard, type FreeBoard, type FreeColor } from "./freeBoard";
import { MoveLine } from "./MoveLine";
import { plural, Seal } from "./parts";
import { moveSound } from "./sound";
import type { Lesson, LessonStep, MoveStep } from "./types";

type Phase = "intro" | "play" | "reply" | "solved" | "finished";

const NO_DESTS = new Map<string, string[]>();

/** Square where the piece ends (castling may be written king onto rook) */
const landing = (uci: string) => ({ e1h1: "g1", e1a1: "c1", e8h8: "g8", e8a8: "c8" })[uci] ?? uci.slice(2, 4);

/** Aurèle's own line for a step, with its mood (neutral by default). */
const stepLine = (step: LessonStep): AureleLine => ({ mood: step.mood ?? "neutral", text: step.say });

/**
 * Plays one lesson, step after step: Aurèle comments a position, asks for a move (hint after a
 * miss, the move itself after two), lets a piece roam to collect stars, or asks a question.
 * `onComplete` is called once, when the last step is done; `perfect` means no miss and no hint.
 * Keyboard: Enter goes on, the arrows walk through the line, 1 to 4 answer a question.
 */
export function LessonPlayer({
  lesson,
  courseTitle,
  look,
  onExit,
  onComplete,
  onNext,
  nextTitle,
  serverUrl,
  place,
  opening,
  exitLabel = "Les cours",
  onStep,
  ending,
}: {
  /** For the bot of the mini-games */
  serverUrl?: string;
  lesson: Lesson;
  courseTitle: string;
  look: BoardLook;
  onExit: () => void;
  onComplete: (perfect: boolean) => void;
  onNext?: () => void;
  nextTitle?: string;
  /** "Leçon 2 sur 9" */
  place?: string;
  /** First moves of the course (SAN), to show where a line comes from */
  opening?: string;
  exitLabel?: string;
  /** A "find the move" step is done; `clean`: without a miss or a hint */
  onStep?: (index: number, step: MoveStep, clean: boolean) => void;
  /** Last words, when they are not those of a lesson */
  ending?: { title: string; text: string };
}) {
  const fens = useMemo(() => stepFens(lesson), [lesson]);
  const histories = useMemo(() => stepHistories(lesson, fens, opening), [lesson, fens, opening]);
  const [stepIdx, setStepIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>("intro");
  const [line, setLine] = useState<AureleLine>(() => stepLine(lesson.steps[0]!));
  const [tick, setTick] = useState(0);
  const bump = () => setTick((n) => n + 1);
  const tree = useRef(new GameTree(fens[0]));
  // Move steps: index of the next player move in `solution`
  const [solIdx, setSolIdx] = useState(0);
  const [misses, setMisses] = useState(0);
  const [hintLevel, setHintLevel] = useState(0);
  // Free steps
  const [free, setFree] = useState<{ board: FreeBoard; left: string[]; moves: number; last?: [string, string] } | null>(null);
  // Quiz steps
  const [chosen, setChosen] = useState<number | null>(null);
  const mistakes = useRef(0);
  const hintUsed = useRef(false);
  const [restarts, setRestarts] = useState(0);
  /** A miss or a hint in this step */
  const stepMissed = useRef(false);
  /** The furthest step reached: those before can be left without being solved again */
  const reached = useRef(0);
  reached.current = Math.max(reached.current, stepIdx);
  /** Move of the line being looked at (-1: before the first one); null: where the lesson stands */
  const [peek, setPeek] = useState<number | null>(null);
  /** The moves shown by a step are all played: its arrows can appear */
  const [settled, setSettled] = useState(false);
  /** Mark on the square of the last answer */
  const [verdict, setVerdict] = useState<{ square: string; kind: "good" | "mistake" } | null>(null);
  const timers = useRef<number[]>([]);
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const step = lesson.steps[stepIdx]!;
  const fen = fens[stepIdx]!;
  const total = lesson.steps.length;

  // Set up each step
  useEffect(() => {
    clearTimers();
    tree.current = new GameTree(fen);
    setSolIdx(0);
    setMisses(0);
    setHintLevel(0);
    setChosen(null);
    setFree(null);
    setPeek(null);
    setVerdict(null);
    stepMissed.current = false;
    setLine(stepLine(step));
    const shown = step.type === "say" ? (step.play ?? []) : step.type === "move" ? (step.pre ?? []) : [];
    setSettled(shown.length === 0);
    const show = (uci: string, i: number, first: number, then?: () => void) =>
      later(() => {
        moveSound(tree.current.playUci(uci));
        bump();
        if (i < shown.length - 1) return;
        setSettled(true);
        then?.();
      }, first + i * 650);
    if (step.type === "free") {
      setFree({ board: parseBoard(fen), left: [...step.targets], moves: 0 });
      setPhase("play");
    } else if (step.type === "move" && step.pre?.length) {
      setPhase("intro");
      step.pre.forEach((uci, i) => show(uci, i, 600, () => setPhase("play")));
    } else if (step.type === "move" || step.type === "quiz" || step.type === "game") {
      setGameOver(null);
      setPhase("play");
    } else {
      setPhase("solved");
      (step.play ?? []).forEach((uci, i) => show(uci, i, 450));
    }
    bump();
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id, stepIdx, restarts]);

  const solved = (text?: string) => {
    setLine(text ? { mood: "happy", text } : aureleLine("good"));
    setHintLevel(0);
    setPhase("solved");
  };

  /** The answer was right: a mark on its square, and the step is noted for the review */
  const moveSolved = (s: MoveStep, uci: string) => {
    setVerdict({ square: landing(uci), kind: "good" });
    onStep?.(stepIdx, s, !stepMissed.current);
    solved(s.success);
  };

  const canGoOn = phase === "solved" || (phase !== "finished" && stepIdx < reached.current);
  const next = useCallback(() => {
    if (!canGoOn) return;
    if (stepIdx + 1 < total) {
      setStepIdx(stepIdx + 1);
      return;
    }
    const perfect = mistakes.current === 0 && !hintUsed.current;
    setLine(aureleLine(perfect ? "perfect" : "end"));
    setPhase("finished");
    soundEngine.playGameEnd(true);
    onComplete(perfect);
  }, [canGoOn, stepIdx, total, onComplete]);

  const restartLesson = () => {
    mistakes.current = 0;
    hintUsed.current = false;
    reached.current = 0;
    if (stepIdx === 0) setRestarts((n) => n + 1);
    setStepIdx(0);
  };

  // --------------------------------------------------------------------------- Move steps

  const playerColor: "white" | "black" =
    step.type === "move" ? ((fen.split(" ")[1] === "w") === ((step.pre?.length ?? 0) % 2 === 0) ? "white" : "black") : "white";

  const onMoveStep = (uci: string) => {
    if (step.type !== "move" || phase !== "play") return;
    const before = tree.current.current.fen;
    const listed = alternatives(step.solution[solIdx]!).find((a) => sameMove(a, uci));
    const isLast = solIdx === lastPlayerIndex(step);
    const byRule = !listed && isLast && step.accept ? meetsAccept(before, uci, step.accept) === true : false;
    if (listed || byRule) {
      moveSound(tree.current.playUci(uci) ?? (listed ? tree.current.playUci(listed) : null));
      bump();
      const reply = solIdx + 1;
      if (byRule || reply >= step.solution.length) {
        moveSolved(step, uci);
        return;
      }
      setVerdict(null);
      setPhase("reply");
      setLine(aureleLine("goOn"));
      setHintLevel(0);
      later(() => {
        const answer = alternatives(step.solution[reply]!).find((a) => new GameTree(tree.current.current.fen).playUci(a));
        if (answer) moveSound(tree.current.playUci(answer));
        const after = reply + 1;
        setSolIdx(after);
        bump();
        if (after >= step.solution.length) moveSolved(step, uci);
        else setPhase("play");
      }, 550);
      return;
    }
    // A miss: say why, show the move a moment, then take it back
    mistakes.current++;
    stepMissed.current = true;
    const used = misses + 1;
    setMisses(used);
    setHintLevel((h) => Math.max(h, used >= 2 ? 2 : 1));
    const own = step.wrong?.[uci] ?? (used < 2 ? step.miss : undefined);
    setLine(own ? { mood: "worried", text: own } : aureleLine(used >= 2 ? "hint2" : step.accept === "mate" ? "wrongMate" : "wrong"));
    const missed = tree.current.playUci(uci);
    if (missed) {
      moveSound(missed);
      setVerdict({ square: landing(uci), kind: "mistake" });
      setPhase("reply");
      bump();
      later(() => {
        tree.current.goBack();
        setVerdict(null);
        setPhase("play");
        bump();
      }, 800);
    }
  };

  const askHint = () => {
    hintUsed.current = true;
    stepMissed.current = true;
    setHintLevel((h) => Math.min(2, h + 1));
  };

  // --------------------------------------------------------------------------- Mini-games

  /** Mini-game lost: why, shown with a "Try again" button */
  const [gameOver, setGameOver] = useState<string | null>(null);
  const myMoves = () => {
    const mine = fen.split(" ")[1];
    return tree.current.getPathToCurrent().filter((n) => n.uci && n.fen.split(" ")[1] !== mine).length;
  };
  const lose = (why: string) => {
    mistakes.current++;
    setGameOver(why);
    setLine({ mood: "worried", text: why });
    setPhase("intro");
  };

  const onGameMove = (uci: string) => {
    if (step.type !== "game" || phase !== "play") return;
    const mine = tree.current.playUci(uci);
    if (!mine) return;
    moveSound(mine);
    bump();
    const n = myMoves();
    const st = tree.current.getStatus();
    if (step.goal === "mate" && st.isCheckmate) return solved(step.success ?? "Échec et mat ! Bien joué.");
    if (step.goal === "promote" && uci.length === 5) return solved(step.success ?? "Promotion ! Le pion est devenu une dame.");
    if (step.goal === "hold" && n >= step.moves) return solved(step.success ?? `Tu as tenu ${step.moves} coups. Solide !`);
    if (st.isGameOver) {
      if (step.goal === "hold") return solved(step.success ?? "Partie nulle : objectif atteint.");
      return lose(st.isStalemate ? "Pat ! Le roi adverse ne peut plus bouger sans être en échec : c'est nul. Recommence." : "La partie est nulle. Recommence.");
    }
    if (step.goal !== "hold" && n >= step.moves) {
      return lose(`Plus de coups : il fallait y arriver en ${step.moves} coups. Recommence !`);
    }
    setPhase("reply");
    const sans = tree.current.getPathToCurrent().flatMap((x) => (x.san ? [x.san] : []));
    const here = tree.current.current.fen;
    const fallback = () => {
      const all = [...tree.current.getLegalDests()].flatMap(([from, tos]) => tos.map((to) => from + to));
      return all[Math.floor(Math.random() * all.length)]!;
    };
    const answer = async () => {
      if (step.book) {
        const legal = tree.current.getLegalDests();
        const real = drawMove(await amateurMoves(here).catch(() => []), (u) => !!legal.get(u.slice(0, 2))?.includes(u.slice(2, 4)));
        if (real) return real.uci;
      }
      return (await fetchBotMove(serverUrl ?? "", here, sans, { engine: "stockfish17", elo: step.botElo, adaptive: false, playstyle: "human_balanced" })).uci;
    };
    void Promise.all([
      answer().catch(fallback),
      new Promise((r) => setTimeout(r, 450)),
    ]).then(([botUci]) => {
      if (tree.current.current.fen !== here) return; // step changed meanwhile
      moveSound(tree.current.playUci(botUci) ?? tree.current.playUci(fallback()));
      bump();
      const after = tree.current.getStatus();
      if (after.isCheckmate) return lose("Mat ! Le bot t'a eu. Recommence, et surveille ton roi.");
      if (after.isGameOver) {
        if (step.goal === "hold") return solved(step.success ?? "Partie nulle : objectif atteint.");
        return lose("La partie est nulle. Recommence.");
      }
      if (step.goal === "promote") {
        const mine = fen.split(" ")[1] === "w" ? "P" : "p";
        if (!tree.current.current.fen.split(" ")[0]!.includes(mine)) return lose("Ton dernier pion a été pris. Recommence !");
      }
      setPhase("play");
    });
  };

  const retryGame = () => setRestarts((r) => r + 1);

  // --------------------------------------------------------------------------- Free steps

  const moverColor: FreeColor = fen.split(" ")[1] === "b" ? "black" : "white";

  const onFreeMove = (uci: string) => {
    if (step.type !== "free" || !free || phase !== "play") return;
    const from = uci.slice(0, 2);
    const to = uci.slice(2, 4);
    const board = applyFree(free.board, uci);
    if (free.board.has(to)) soundEngine.playCapture();
    else soundEngine.playMove();
    const left = free.left.filter((t) => t !== to);
    const moves = free.moves + 1;
    setFree({ board, left, moves, last: [from, to] });
    if (left.length === 0) {
      if (step.par !== undefined && moves > step.par) {
        setLine({ mood: "neutral", text: `Toutes les étoiles, bravo ! Petit défi : c'est faisable en ${step.par} coup${step.par > 1 ? "s" : ""}.` });
        setPhase("solved");
      } else solved(step.success);
    } else if (left.length < free.left.length) setLine(aureleLine("collect", line.text));
  };

  const restartFree = () => {
    if (step.type !== "free") return;
    setFree({ board: parseBoard(fen), left: [...step.targets], moves: 0 });
    setLine(stepLine(step));
    setPhase("play");
  };

  // --------------------------------------------------------------------------- Quiz steps

  // Answers in a new order each time, so the right one is never always in the same place
  const order = useMemo(() => {
    const n = step.type === "quiz" ? step.answers.length : 0;
    const o = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [o[i], o[j]] = [o[j]!, o[i]!];
    }
    return o;
  }, [step]);

  const answer = (i: number) => {
    if (step.type !== "quiz" || chosen !== null) return;
    setChosen(i);
    const a = step.answers[i]!;
    if (!a.correct) mistakes.current++;
    setLine(aureleLine(a.correct ? "quizGood" : "quizWrong"));
    setPhase("solved");
  };

  // --------------------------------------------------------------------------- Board

  const status = tree.current.getStatus();
  const node = tree.current.current;
  const isFree = step.type === "free" && free !== null;
  /** The line so far: what led to this step, then what was played in it */
  const moves = useMemo(
    () => (step.type === "free" ? [] : [...histories[stepIdx]!, ...tree.current.getPathToCurrent().flatMap((n) => (n.san && n.uci ? [{ san: n.san, uci: n.uci, fen: n.fen, ply: n.ply }] : []))]),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [histories, stepIdx, node.id, restarts, tick],
  );
  const firstPly = moves[0] ? (Number(moves[0].fen.split(" ")[5]) - 1) * 2 + (moves[0].fen.split(" ")[1] === "b" ? 1 : 0) : 0;
  const history = histories[stepIdx]!;
  const looking = peek !== null && peek < moves.length - 1;
  const lookedAt = looking ? moves[peek] : undefined;
  const look0 = looking ? (lookedAt?.fen ?? (history.length ? INITIAL_FEN : fen)) : null;
  const boardFenNow = isFree ? boardFen(free.board, moverColor) : (look0 ?? node.fen);
  const gameColor: "white" | "black" = fen.split(" ")[1] === "b" ? "black" : "white";
  const canMove =
    phase === "play" &&
    !looking &&
    (isFree || (step.type === "move" && status.turn === playerColor) || (step.type === "game" && status.turn === gameColor));
  const turnColor = isFree ? moverColor : look0 ? (look0.split(" ")[1] === "b" ? "black" : "white") : status.turn;
  const orientation =
    step.orientation ?? (step.type === "move" ? playerColor : step.type === "free" ? moverColor : step.type === "game" ? gameColor : "white");
  const lastMove: [string, string] | undefined = isFree
    ? free.last
    : looking
      ? lookedAt && [lookedAt.uci.slice(0, 2), lookedAt.uci.slice(2, 4)]
      : node.uci
        ? [node.uci.slice(0, 2), node.uci.slice(2, 4)]
        : undefined;

  const dests = useMemo(() => {
    if (!canMove) return NO_DESTS;
    if (isFree && step.type === "free") return freeDests(free.board, moverColor, new Set(free.left), step.roles);
    return tree.current.getLegalDests();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canMove, isFree, free, node.id, stepIdx]);

  const hintMove = step.type === "move" && phase === "play" ? alternatives(step.solution[solIdx]!)[0]! : null;
  const shapes = useMemo<BoardArrowShape[]>(() => {
    const out: BoardArrowShape[] = [];
    if (looking) return out;
    if (phase !== "finished" && settled)
      for (const m of step.marks ?? []) out.push({ orig: m.from, dest: m.to, brush: m.color ?? "green" });
    if (hintMove && hintLevel >= 2) out.push({ orig: hintMove.slice(0, 2), dest: hintMove.slice(2, 4), brush: "paleGreen" });
    else if (hintMove && hintLevel === 1) out.push({ orig: hintMove.slice(0, 2), brush: "green" });
    // Targets that hold an enemy piece: circled instead of a star
    if (isFree) for (const t of free.left) if (free.board.has(t)) out.push({ orig: t, brush: "red" });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIdx, phase, hintMove, hintLevel, free, looking, settled]);

  const stars = isFree ? free.left.filter((t) => !free.board.has(t)) : [];

  // --------------------------------------------------------------------------- Keyboard

  const pickMove = (i: number) => setPeek(i >= moves.length - 1 ? null : i);
  const onKey = useRef<(e: KeyboardEvent) => void>(() => {});
  onKey.current = (e) => {
    const t = e.target as HTMLElement | null;
    if (e.ctrlKey || e.metaKey || e.altKey || (t && (t.closest("input, select, textarea") || t.isContentEditable))) return;
    if (e.key === "ArrowLeft" && moves.length) setPeek(Math.max(-1, (looking ? peek : moves.length - 1) - 1));
    else if (e.key === "ArrowRight") {
      if (looking) pickMove(peek + 1);
      else if (canGoOn) next();
    } else if (e.key === "Enter" || e.key === " ") {
      // On a button, the button's own action
      if (t?.closest("button, a")) return;
      if (looking) setPeek(null);
      else next();
    } else if (step.type === "quiz" && chosen === null && /^[1-9]$/.test(e.key) && order[Number(e.key) - 1] !== undefined) answer(order[Number(e.key) - 1]!);
    else return;
    e.preventDefault();
  };
  useEffect(() => {
    const listen = (e: KeyboardEvent) => onKey.current(e);
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, []);

  // --------------------------------------------------------------------------- Layout

  const finished = phase === "finished";
  const doneSteps = finished ? total : stepIdx + (phase === "solved" ? 1 : 0);
  const perfect = mistakes.current === 0 && !hintUsed.current;
  const explained = useRef<HTMLParagraphElement | null>(null);
  // The answer just given is explained under the question: bring it into view on a small screen
  useEffect(() => {
    if (chosen !== null) explained.current?.scrollIntoView({ block: "nearest" });
  }, [chosen]);
  const goOn = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    if (phase === "solved") goOn.current?.focus({ preventScroll: true });
  }, [phase, stepIdx]);

  const primary = "w-full flex items-center justify-center gap-2 px-4 h-[3.25rem] rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold transition-colors";
  const secondary = "w-full flex items-center justify-center gap-2 px-4 h-[3.25rem] rounded-xl bg-zinc-800 hover:bg-zinc-700 font-semibold text-zinc-100 transition-colors";

  /** The one thing to do now, always at the same place */
  const action = finished ? null : looking ? (
    <button key="live" type="button" onClick={() => setPeek(null)} className={secondary}>
      <ArrowRight className="w-4 h-4" /> Revenir à la position
    </button>
  ) : gameOver ? (
    <button key="retry" type="button" onClick={retryGame} className={primary}>
      <RotateCcw className="w-4 h-4" /> Recommencer la partie
    </button>
  ) : phase === "solved" ? (
    // Its own key: Enter pressed twice must not land on the hint that takes its place
    <button key="next" type="button" ref={goOn} onClick={next} className={primary}>
      {stepIdx + 1 < total ? "Continuer" : ending ? "Terminer" : "Terminer la leçon"} <ArrowRight className="w-4 h-4" />
    </button>
  ) : step.type === "move" && phase === "play" && hintLevel < 2 ? (
    <button key="hint" type="button" onClick={askHint} className={secondary}>
      <Lightbulb className="w-4 h-4 text-amber-400" /> {hintLevel === 0 ? "Un indice" : "Montre-moi le coup"}
    </button>
  ) : step.type === "free" && free && free.moves > 0 ? (
    <button key="again" type="button" onClick={restartFree} className={secondary}>
      <RotateCcw className="w-4 h-4" /> Recommencer
    </button>
  ) : null;

  return (
    <main className="lesson w-full max-w-[1500px] mx-auto lg:px-6 lg:py-6 flex flex-col lg:flex-row lg:gap-8 items-stretch lg:items-start justify-center">
      <header className="lg:hidden px-4 pt-2.5 pb-2 space-y-2">
        <Progress title={lesson.title} total={total} done={doneSteps} at={finished ? -1 : stepIdx} onBack={!finished && stepIdx > 0 ? () => setStepIdx(stepIdx - 1) : undefined} />
      </header>

      {/* Edge to edge on a phone, with room for the text and the button under it */}
      <div className="self-center lg:self-start shrink-0 max-w-full">
        <div className="relative">
          <Board2D
            fen={boardFenNow}
            turnColor={turnColor}
            movableColor={canMove ? turnColor : "none"}
            orientation={orientation}
            dests={dests}
            lastMove={lastMove}
            isCheck={!isFree && !looking && status.isCheck}
            theme={look.theme}
            coordinates={look.coordinates}
            showDests={look.showDests}
            highlightLastMove={look.highlightLastMove}
            animationMs={look.animationMs}
            autoQueen={look.autoQueen}
            autoShapes={shapes}
            badge={verdict && !looking ? verdict : undefined}
            onMove={isFree ? onFreeMove : step.type === "game" ? onGameMove : onMoveStep}
          />
          {stars.length > 0 && <Stars squares={stars} orientation={orientation} />}
          {verdict?.kind === "good" && !looking && <Ripple key={`${stepIdx}-${restarts}`} square={verdict.square} orientation={orientation} />}
        </div>
      </div>

      <aside className="flex-1 lg:flex-none w-full max-w-xl lg:w-96 self-center lg:self-start flex flex-col gap-4 px-4 lg:px-0 pt-3 lg:pt-0">
        <header className="hidden lg:block space-y-3">
          <p className="text-sm text-zinc-400">
            {courseTitle}
            {place && `, ${place.charAt(0).toLowerCase()}${place.slice(1)}`}
          </p>
          <Progress heading title={lesson.title} total={total} done={doneSteps} at={finished ? -1 : stepIdx} onBack={!finished && stepIdx > 0 ? () => setStepIdx(stepIdx - 1) : undefined} />
        </header>

        {finished ? (
          <section aria-label={ending?.title ?? "Leçon terminée"} className="rounded-3xl bg-zinc-50 text-zinc-950 p-5 space-y-5">
            <div className="flex items-center gap-4">
              <Seal stamp className={`w-20 h-20 -rotate-6 ${perfect || ending ? "" : "seal-plain"}`} />
              <div className="min-w-0">
                <h2 className="font-display text-xl leading-tight !text-zinc-950">{ending?.title ?? (perfect ? "Sans une faute" : "Leçon terminée")}</h2>
                <p className="text-sm text-zinc-700">
                  {ending?.text ?? (perfect ? "Le cachet est à toi." : `${mistakes.current ? plural(mistakes.current, "erreur") : "Aucune erreur, mais un indice"}. Rejoue-la sans aide ni faute pour gagner le cachet.`)}
                </p>
              </div>
            </div>
            <div className="space-y-2">
              {onNext && (
                <button type="button" onClick={onNext} className={`${primary} !h-auto py-3 flex-col !gap-0`}>
                  <span className="flex items-center gap-2">
                    Leçon suivante <ArrowRight className="w-4 h-4" />
                  </span>
                  {nextTitle && <span className="text-sm font-normal">{nextTitle}</span>}
                </button>
              )}
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={restartLesson} className={`${secondary} !px-2 text-sm`}>
                  <RotateCcw className="w-4 h-4" /> Rejouer
                </button>
                <button type="button" onClick={onExit} className={`${onNext ? secondary : primary} !px-2 text-sm`}>
                  {exitLabel}
                </button>
              </div>
            </div>
            <p className="text-sm italic text-zinc-600">« {line.text} » Maître Aurèle</p>
          </section>
        ) : (
          <>
            {/* Room for the longest text: the button below never moves while reading */}
            <div className="lg:min-h-[9.5rem]">
              <AureleSays line={line} />
            </div>

            {step.type === "move" && hintLevel >= 1 && phase !== "solved" && (
              <p className="flex items-start gap-2.5 rounded-xl bg-amber-950/50 border border-amber-800/60 px-3.5 py-2.5 leading-snug text-amber-50">
                <Lightbulb className="w-4 h-4 mt-1 shrink-0 text-amber-400" />
                <span>{hintLevel >= 2 ? `${step.hint} Suis la flèche.` : step.hint}</span>
              </p>
            )}

            {step.type === "quiz" && (
              <div className="space-y-2">
                {order.map((i, pos) => {
                  const a = step.answers[i]!;
                  const picked = chosen === i;
                  const reveal = chosen !== null;
                  const tone = !reveal
                    ? "bg-zinc-900 border-white/15 hover:border-amber-500 hover:bg-zinc-800 active:bg-zinc-800 text-zinc-100"
                    : a.correct
                      ? "bg-emerald-950/60 border-emerald-500/70 text-emerald-200"
                      : picked
                        ? "bg-red-950/50 border-red-500/60 text-red-100"
                        : "bg-transparent border-white/5 text-zinc-500";
                  return (
                    <button
                      key={i}
                      type="button"
                      disabled={reveal}
                      onClick={() => answer(i)}
                      className={`w-full text-left flex items-center gap-3 px-3 py-2.5 min-h-[3.25rem] rounded-xl border leading-snug transition-colors ${tone}`}
                    >
                      <span className="w-7 h-7 rounded-lg bg-black/30 grid place-items-center text-sm font-bold shrink-0">
                        {reveal && a.correct ? <Check className="w-4 h-4" aria-label="Bonne réponse" /> : reveal && picked ? <X className="w-4 h-4" aria-label="Ta réponse" /> : pos + 1}
                      </span>
                      <span className="flex-1">{a.text}</span>
                    </button>
                  );
                })}
                {chosen !== null && (
                  <p ref={explained} className="scroll-mb-[calc(7rem+env(safe-area-inset-bottom))] px-1 pt-1 leading-relaxed text-zinc-200">
                    {step.answers[chosen]?.why ?? step.explain}
                  </p>
                )}
              </div>
            )}

            {step.type === "free" && free && (
              <p className="flex justify-between text-sm text-zinc-300">
                <span>
                  Étoiles : <b className="text-white tabular-nums">{step.targets.length - free.left.length}</b> sur {step.targets.length}
                </span>
                <span>
                  Coups : <b className="text-white tabular-nums">{free.moves}</b>
                  {step.par !== undefined && ` (possible en ${step.par})`}
                </span>
              </p>
            )}

            {step.type === "game" && (
              <p className="flex justify-between gap-3 text-sm text-zinc-300">
                <span>
                  {step.goal === "mate" ? "Mater" : step.goal === "promote" ? "Promouvoir un pion" : "Tenir sans être maté"}, bot {step.botElo.toLocaleString("fr-FR")}
                </span>
                <span className="whitespace-nowrap">
                  {phase === "reply" ? <span className="text-amber-300">il réfléchit…</span> : <>Coup <b className="text-white tabular-nums">{myMoves()}</b> sur {step.moves}</>}
                </span>
              </p>
            )}

            {moves.length > 0 && step.type !== "free" && (
              <MoveLine
                moves={moves.map((m, i) => ({ san: m.san, ply: firstPly + i }))}
                current={looking ? peek : moves.length - 1}
                onPick={pickMove}
                label="La ligne jusqu'ici"
                className="order-last overflow-x-auto lg:flex-wrap lg:overflow-y-auto lg:max-h-32 [scrollbar-width:none] -mx-4 px-4 lg:mx-0 lg:px-0"
              />
            )}
          </>
        )}

        {action && (
          <div className="sticky bottom-0 z-10 mt-auto lg:mt-0 lg:static -mx-4 px-4 lg:mx-0 lg:px-0 pt-2 pb-3 lg:py-0 bg-zinc-950 lg:bg-transparent">{action}</div>
        )}
        {!finished && <p className="order-last hidden lg:block text-xs text-zinc-500">← et → pour relire la ligne, Entrée pour continuer{step.type === "quiz" ? ", 1 à 4 pour répondre" : ""}.</p>}
      </aside>
    </main>
  );
}

function Progress({ title, heading, total, done, at, onBack }: { title: string; heading?: boolean; total: number; done: number; at: number; onBack?: () => void }) {
  const n = at < 0 ? total : at + 1;
  return (
    <>
      <h1 className={heading ? "font-display text-2xl leading-tight text-white text-balance" : "font-semibold text-white truncate"}>{title}</h1>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          disabled={!onBack}
          aria-label="Étape précédente"
          title="Étape précédente"
          className="-my-2 -ml-2 w-9 h-9 grid place-items-center rounded-lg text-zinc-300 hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex-1 flex gap-[3px]" role="progressbar" aria-label="Avancement de la leçon" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}>
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className="h-1.5 flex-1 rounded-full bg-white/15 overflow-hidden">
              <span className={`block h-full rounded-full origin-left transition-transform duration-300 motion-reduce:transition-none ${i < done ? "bg-amber-500" : "bg-zinc-400"}`} style={{ transform: `scaleX(${i < done ? 1 : i === at ? 0.35 : 0})` }} />
            </span>
          ))}
        </div>
        <span className="text-sm tabular-nums text-zinc-300">
          {n}/{total}
        </span>
      </div>
    </>
  );
}

/** One ring leaving the square of a right answer. Drawn once, nothing for reduced motion. */
function Ripple({ square, orientation }: { square: string; orientation: "white" | "black" }) {
  const f = square.charCodeAt(0) - 97;
  const r = Number(square[1]) - 1;
  const x = orientation === "white" ? f : 7 - f;
  const y = orientation === "white" ? 7 - r : r;
  return <span aria-hidden="true" className="lesson-ripple" style={{ left: `${x * 12.5}%`, top: `${y * 12.5}%` }} />;
}

/** Ivory stars drawn over the board on the squares still to collect. */
function Stars({ squares, orientation }: { squares: string[]; orientation: "white" | "black" }) {
  return (
    <div className="pointer-events-none absolute top-0 left-0 z-10" style={{ width: "var(--board)", height: "var(--board)" }} aria-hidden="true">
      {squares.map((s) => {
        const f = s.charCodeAt(0) - 97;
        const r = Number(s[1]) - 1;
        const x = orientation === "white" ? f : 7 - f;
        const y = orientation === "white" ? 7 - r : r;
        return (
          <span key={s} className="absolute flex items-center justify-center" style={{ left: `${x * 12.5}%`, top: `${y * 12.5}%`, width: "12.5%", height: "12.5%" }}>
            <svg viewBox="0 0 24 24" className="w-[62%] h-[62%] drop-shadow-[0_2px_4px_rgba(0,0,0,0.55)] animate-pulse">
              <path
                d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1 6.1 20.3l1.3-6.5L2.5 9.3l6.6-.8z"
                fill="#F2EDE3"
                stroke="#D7263D"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        );
      })}
    </div>
  );
}
