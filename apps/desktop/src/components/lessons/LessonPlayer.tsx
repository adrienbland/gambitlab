import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Lightbulb, RotateCcw, Sparkles, X } from "lucide-react";
import { GameTree } from "@gambitlab/chess-core";
import { fetchBotMove } from "../../bridge/engine";
import { Board2D, type BoardArrowShape } from "../Board2D";
import type { BoardLook } from "../puzzles/PuzzlePlayer";
import { AureleSays } from "./Aurele";
import { aureleLine, type AureleLine } from "./aureleArt";
import { alternatives, lastPlayerIndex, meetsAccept, sameMove, stepFens } from "./engine";
import { applyFree, boardFen, freeDests, parseBoard, type FreeBoard, type FreeColor } from "./freeBoard";
import type { Lesson, LessonStep } from "./types";

type Phase = "intro" | "play" | "reply" | "solved" | "finished";

const NO_DESTS = new Map<string, string[]>();

/** Aurèle's own line for a step, with its mood (neutral by default). */
const stepLine = (step: LessonStep): AureleLine => ({ mood: step.mood ?? "neutral", text: step.say });

/**
 * Plays one lesson, step after step: Aurèle comments a position, asks for a move (hint after a
 * miss, the move itself after two), lets a piece roam to collect stars, or asks a question.
 * `onComplete` is called once, when the last step is done; `perfect` means no miss and no hint.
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
}) {
  const fens = useMemo(() => stepFens(lesson), [lesson]);
  const [stepIdx, setStepIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>("intro");
  const [line, setLine] = useState<AureleLine>(() => stepLine(lesson.steps[0]!));
  const [, setTick] = useState(0);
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
    setLine(stepLine(step));
    if (step.type === "free") {
      setFree({ board: parseBoard(fen), left: [...step.targets], moves: 0 });
      setPhase("play");
    } else if (step.type === "move" && step.pre?.length) {
      setPhase("intro");
      step.pre.forEach((uci, i) =>
        later(() => {
          tree.current.playUci(uci);
          bump();
          if (i === step.pre!.length - 1) setPhase("play");
        }, 700 + i * 600),
      );
    } else if (step.type === "move" || step.type === "quiz" || step.type === "game") {
      setGameOver(null);
      setPhase("play");
    } else {
      setPhase("solved");
      (step.play ?? []).forEach((uci, i) =>
        later(() => {
          tree.current.playUci(uci);
          bump();
        }, 900 + i * 700),
      );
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

  const next = useCallback(() => {
    if (phase !== "solved") return;
    if (stepIdx + 1 < total) {
      setStepIdx(stepIdx + 1);
      return;
    }
    const perfect = mistakes.current === 0 && !hintUsed.current;
    setLine(aureleLine(perfect ? "perfect" : "end"));
    setPhase("finished");
    onComplete(perfect);
  }, [phase, stepIdx, total, onComplete]);

  // Space or Enter goes on, as a click on the bubble would
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== " " && e.key !== "Enter") return;
      const t = e.target as HTMLElement | null;
      if (t && (t.closest("button, input, select, textarea, a") || t.isContentEditable)) return;
      if (phase !== "solved") return;
      e.preventDefault();
      next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, next]);

  const restartLesson = () => {
    mistakes.current = 0;
    hintUsed.current = false;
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
      if (!tree.current.playUci(uci) && listed) tree.current.playUci(listed);
      bump();
      const reply = solIdx + 1;
      if (byRule || reply >= step.solution.length) {
        solved(step.success);
        return;
      }
      setPhase("reply");
      setLine(aureleLine("goOn"));
      setHintLevel(0);
      later(() => {
        const answer = alternatives(step.solution[reply]!).find((a) => new GameTree(tree.current.current.fen).playUci(a));
        if (answer) tree.current.playUci(answer);
        const after = reply + 1;
        setSolIdx(after);
        bump();
        if (after >= step.solution.length) solved(step.success);
        else setPhase("play");
      }, 600);
      return;
    }
    // A miss: say why, show the move a moment, then take it back
    mistakes.current++;
    const used = misses + 1;
    setMisses(used);
    setHintLevel((h) => Math.max(h, used >= 2 ? 2 : 1));
    const own = step.wrong?.[uci] ?? (used < 2 ? step.miss : undefined);
    setLine(own ? { mood: "worried", text: own } : aureleLine(used >= 2 ? "hint2" : step.accept === "mate" ? "wrongMate" : "wrong"));
    if (tree.current.playUci(uci)) {
      setPhase("reply");
      bump();
      later(() => {
        tree.current.goBack();
        setPhase("play");
        bump();
      }, 700);
    }
  };

  const askHint = () => {
    hintUsed.current = true;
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
    if (!tree.current.playUci(uci)) return;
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
    void Promise.all([
      fetchBotMove(serverUrl ?? "", here, sans, { engine: "stockfish17", elo: step.botElo, adaptive: false, playstyle: "human_balanced" })
        .then((r) => r.uci)
        .catch(fallback),
      new Promise((r) => setTimeout(r, 450)),
    ]).then(([botUci]) => {
      if (tree.current.current.fen !== here) return; // step changed meanwhile
      if (!tree.current.playUci(botUci as string)) tree.current.playUci(fallback());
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
  const boardFenNow = isFree ? boardFen(free.board, moverColor) : node.fen;
  const gameColor: "white" | "black" = fen.split(" ")[1] === "b" ? "black" : "white";
  const canMove =
    phase === "play" &&
    (isFree || (step.type === "move" && status.turn === playerColor) || (step.type === "game" && status.turn === gameColor));
  const turnColor = isFree ? moverColor : status.turn;
  const orientation =
    step.orientation ?? (step.type === "move" ? playerColor : step.type === "free" ? moverColor : step.type === "game" ? gameColor : "white");
  const lastMove: [string, string] | undefined = isFree ? free.last : node.uci ? [node.uci.slice(0, 2), node.uci.slice(2, 4)] : undefined;

  const dests = useMemo(() => {
    if (!canMove) return NO_DESTS;
    if (isFree && step.type === "free") return freeDests(free.board, moverColor, new Set(free.left), step.roles);
    return tree.current.getLegalDests();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canMove, isFree, free, node.id, stepIdx]);

  const hintMove = step.type === "move" && phase === "play" ? alternatives(step.solution[solIdx]!)[0]! : null;
  const shapes = useMemo<BoardArrowShape[]>(() => {
    const out: BoardArrowShape[] = [];
    if (phase !== "finished")
      for (const m of step.marks ?? []) out.push({ orig: m.from, dest: m.to, brush: m.color ?? "green" });
    if (hintMove && hintLevel >= 2) out.push({ orig: hintMove.slice(0, 2), dest: hintMove.slice(2, 4), brush: "paleGreen" });
    else if (hintMove && hintLevel === 1) out.push({ orig: hintMove.slice(0, 2), brush: "green" });
    // Targets that hold an enemy piece: circled instead of a star
    if (isFree) for (const t of free.left) if (free.board.has(t)) out.push({ orig: t, brush: "red" });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIdx, phase, hintMove, hintLevel, free]);

  const stars = isFree ? free.left.filter((t) => !free.board.has(t)) : [];

  // --------------------------------------------------------------------------- Layout

  const finished = phase === "finished";
  const doneSteps = finished ? total : stepIdx + (phase === "solved" ? 1 : 0);
  const perfect = mistakes.current === 0 && !hintUsed.current;

  return (
    <div className="flex flex-col lg:flex-row gap-5 items-center lg:items-start justify-center">
      {/* Board size: the whole width on a phone (panel below), the room left by the panel on a desktop */}
      <div className="shrink-0 max-w-full [--board:clamp(260px,min(100vw_-_32px,100dvh_-_17rem),900px)] lg:[--board:clamp(260px,min(100vw_-_27rem,100dvh_-_8rem),900px)]">
        <div className="relative">
          <Board2D
            fen={boardFenNow}
            turnColor={turnColor}
            movableColor={canMove ? turnColor : "none"}
            orientation={orientation}
            dests={dests}
            lastMove={lastMove}
            isCheck={!isFree && status.isCheck}
            theme={look.theme}
            coordinates={look.coordinates}
            showDests={look.showDests}
            highlightLastMove={look.highlightLastMove}
            animationMs={look.animationMs}
            autoQueen={look.autoQueen}
            autoShapes={shapes}
            onMove={isFree ? onFreeMove : step.type === "game" ? onGameMove : onMoveStep}
          />
          {stars.length > 0 && <Stars squares={stars} orientation={orientation} />}
        </div>
      </div>

      <aside className="w-full max-w-xl lg:w-80 shrink-0 space-y-4">
        <div className="space-y-2">
          <button type="button" onClick={onExit} className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-white">
            <ArrowLeft className="w-3.5 h-3.5" /> Cours
          </button>
          <p className="font-mono text-[11px] uppercase tracking-widest text-amber-300/90">{courseTitle}</p>
          <h2 className="font-display text-xl font-black uppercase leading-tight text-white">{lesson.title}</h2>
          <div className="flex items-center gap-2" aria-label={`Étape ${Math.min(stepIdx + 1, total)} sur ${total}`}>
            <div className="flex-1 flex gap-1">
              {lesson.steps.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    i < doneSteps ? "bg-amber-500" : i === stepIdx && !finished ? "bg-zinc-500" : "bg-zinc-800"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs tabular-nums text-zinc-400">
              {Math.min(stepIdx + 1, total)}/{total}
            </span>
          </div>
        </div>

        {/* A click on the bubble goes on too */}
        <div
          onClick={phase === "solved" ? next : undefined}
          className={phase === "solved" ? "cursor-pointer" : undefined}
        >
          <AureleSays line={line} />
        </div>

        {!finished && step.type === "move" && hintLevel >= 1 && phase !== "solved" && (
          <p className="flex items-start gap-2 rounded-xl bg-amber-950/40 border border-amber-800/50 px-3 py-2 text-sm text-amber-100">
            <Lightbulb className="w-4 h-4 mt-0.5 shrink-0 text-amber-400" />
            <span>{hintLevel >= 2 ? `${step.hint} Suis la flèche.` : step.hint}</span>
          </p>
        )}

        {!finished && step.type === "quiz" && (
          <div className="space-y-2">
            {order.map((i, pos) => {
              const a = step.answers[i]!;
              const picked = chosen === i;
              const reveal = chosen !== null;
              const tone = !reveal
                ? "bg-zinc-900 border-white/10 hover:border-amber-500/70 hover:bg-zinc-800 text-zinc-100"
                : a.correct
                  ? "bg-emerald-950/60 border-emerald-500/70 text-emerald-100"
                  : picked
                    ? "bg-red-950/50 border-red-500/60 text-red-100"
                    : "bg-zinc-900/60 border-white/5 text-zinc-500";
              return (
                <button
                  key={i}
                  type="button"
                  disabled={reveal}
                  onClick={() => answer(i)}
                  className={`w-full text-left flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-sm transition ${tone}`}
                >
                  <span className="w-6 h-6 rounded-lg bg-black/30 flex items-center justify-center text-xs font-bold shrink-0">
                    {reveal && a.correct ? <Check className="w-4 h-4" /> : reveal && picked ? <X className="w-4 h-4" /> : "ABCD"[pos]}
                  </span>
                  <span className="flex-1">{a.text}</span>
                </button>
              );
            })}
            {chosen !== null && (
              <p className="rounded-xl bg-zinc-900 border border-white/10 px-3.5 py-2.5 text-sm text-zinc-300">
                {step.answers[chosen]?.why ?? step.explain}
              </p>
            )}
          </div>
        )}

        {!finished && step.type === "free" && free && (
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>
              Étoiles : <strong className="text-white tabular-nums">{step.targets.length - free.left.length}</strong> sur {step.targets.length}
              <span className="mx-2 text-zinc-700">·</span>
              Coups : <strong className="text-white tabular-nums">{free.moves}</strong>
              {step.par !== undefined && <span className="text-zinc-500"> / {step.par}</span>}
            </span>
            {free.moves > 0 && (
              <button type="button" onClick={restartFree} className="inline-flex items-center gap-1 hover:text-white">
                <RotateCcw className="w-3.5 h-3.5" /> Recommencer
              </button>
            )}
          </div>
        )}

        {!finished && step.type === "game" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-xl bg-zinc-900 border border-white/10 px-3 py-2 text-xs text-zinc-400">
              <span>
                {step.goal === "mate" ? "Mater" : step.goal === "promote" ? "Promouvoir un pion" : "Tenir sans être maté"} · bot{" "}
                {step.botElo.toLocaleString("fr-FR")}
              </span>
              <span>
                Coups : <strong className="text-white tabular-nums">{myMoves()}</strong> / {step.moves}
                {phase === "reply" && <span className="ml-2 text-amber-300">le bot réfléchit…</span>}
              </span>
            </div>
            {gameOver && (
              <button
                type="button"
                onClick={retryGame}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold"
              >
                <RotateCcw className="w-4 h-4" /> Recommencer la partie
              </button>
            )}
          </div>
        )}

        {!finished && step.type === "move" && phase === "play" && hintLevel < 2 && (
          <button
            type="button"
            onClick={askHint}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-sm font-semibold text-zinc-100"
          >
            <Lightbulb className="w-4 h-4 text-amber-400" /> {hintLevel === 0 ? "Un indice" : "Montre-moi le coup"}
          </button>
        )}

        {phase === "solved" && (
          <button
            type="button"
            onClick={next}
            autoFocus
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold transition"
          >
            {stepIdx + 1 < total ? "Continuer" : "Terminer la leçon"} <ArrowRight className="w-4 h-4" />
          </button>
        )}

        {finished && (
          <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-zinc-900 to-zinc-950 p-5 space-y-4 text-center">
            <div className="mx-auto w-14 h-14 rounded-full bg-amber-500/15 ring-1 ring-amber-500/50 flex items-center justify-center">
              {perfect ? <Sparkles className="w-7 h-7 text-amber-400" /> : <Check className="w-7 h-7 text-amber-400" />}
            </div>
            <div>
              <p className="font-display text-lg font-black uppercase text-white">Leçon terminée</p>
              <p className="text-sm text-zinc-400">
                {perfect ? "Sans faute, sans indice." : `${total} étapes · ${mistakes.current} erreur${mistakes.current > 1 ? "s" : ""}`}
              </p>
            </div>
            <div className="space-y-2">
              {onNext && (
                <button
                  type="button"
                  onClick={onNext}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold"
                >
                  Leçon suivante <ArrowRight className="w-4 h-4" />
                </button>
              )}
              {onNext && nextTitle && <p className="text-xs text-zinc-500 -mt-1">{nextTitle}</p>}
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={restartLesson} className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-sm font-semibold text-zinc-100">
                  <RotateCcw className="w-4 h-4" /> Rejouer
                </button>
                <button type="button" onClick={onExit} className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-sm font-semibold text-zinc-100">
                  Les cours
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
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
