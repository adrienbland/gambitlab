import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, BookOpen, RotateCcw, Undo2 } from "lucide-react";
import { classifyWinPercentDrop, frenchSan, GameTree } from "@gambitlab/chess-core";
import { fetchBotMove, fetchEngineAnalysis } from "../../bridge/engine";
import { soundEngine } from "../../audio/sounds";
import { Board2D, type BoardArrowShape } from "../Board2D";
import type { BoardLook } from "../puzzles/PuzzlePlayer";
import { amateurMoves, drawMove } from "./amateurs";
import { AureleSays } from "./Aurele";
import type { AureleLine } from "./aureleArt";
import { samePosition } from "./engine";
import { MoveLine } from "./MoveLine";
import { plural } from "./parts";
import { moveSound } from "./sound";
import { courseBook, inBook, lessonToReread } from "./surprise";
import type { Course } from "./types";

/** The player's moves in a game: enough to leave the opening */
const LENGTH = 12;
/** A slow engine must not hold the game */
const PATIENCE = 7000;
const NONE = new Map<string, string[]>();

interface Mistake {
  move: string;
  better: string;
  takenBack: boolean;
}
interface Deviation {
  move: string;
  /** Out of 100 games, null when the bot played it */
  share: number | null;
}
type Phase = "mine" | "judged" | "theirs" | "wrong" | "over";

const turnOf = (fen: string): "white" | "black" => (fen.split(" ")[1] === "b" ? "black" : "white");
/** "4...Cf6" */
const numbered = (san: string, fenBefore: string) => `${fenBefore.split(" ")[5]}${turnOf(fenBefore) === "white" ? "." : "..."}${frenchSan(san)}`;
const orNull = <T,>(p: Promise<T>): Promise<T | null> => Promise.race([p.catch(() => null), new Promise<null>((r) => setTimeout(() => r(null), PATIENCE))]);

/**
 * A game from the position of the course against the moves real players play there, with their real
 * frequency: the good ones, the bad ones, those no book mentions. Aurèle says when the opponent
 * leaves the course, and stops the player on a clear mistake.
 */
export function SurpriseGame(props: { course: Course; look: BoardLook; serverUrl: string; onExit: () => void; onLesson: (index: number) => void }) {
  const [round, setRound] = useState(0);
  return <Game key={round} {...props} onAgain={() => setRound(round + 1)} />;
}

function Game({ course, look, serverUrl, onExit, onLesson, onAgain }: { course: Course; look: BoardLook; serverUrl: string; onExit: () => void; onLesson: (index: number) => void; onAgain: () => void }) {
  const side = course.side ?? "white";
  const book = useMemo(() => courseBook(course), [course]);
  const tree = useRef<GameTree>();
  if (!tree.current) {
    tree.current = new GameTree();
    for (const san of (course.moves ?? "").split(/\s+/).filter(Boolean)) tree.current.playSan(san);
  }
  const t = tree.current;
  const [startPly] = useState(() => t.getPathToCurrent().filter((n) => n.uci).length);
  const [phase, setPhase] = useState<Phase>(turnOf(t.current.fen) === side ? "mine" : "theirs");
  const [line, setLine] = useState<AureleLine>({ mood: "neutral", text: "Je joue ce que jouent les vrais joueurs ici, même leurs erreurs. Réponds avec tes idées du cours." });
  const [, setTick] = useState(0);
  const [peek, setPeek] = useState<number | null>(null);
  const [advice, setAdvice] = useState<{ best: string; reply?: string } | null>(null);
  const [engineOff, setEngineOff] = useState(false);
  const [count, setCount] = useState({ mine: 0, book: 0 });
  const mistakes = useRef<Mistake[]>([]);
  const deviations = useRef<Deviation[]>([]);
  const botTold = useRef(false);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const sansNow = () => t.getPathToCurrent().flatMap((n) => (n.san ? [n.san] : []));
  const analyse = (fen: string, sans: string[]) => orNull(fetchEngineAnalysis(serverUrl, fen, sans, 13, 1));
  /** The player's position, looked at while they think */
  const before = useRef<{ fen: string; result: ReturnType<typeof analyse> } | null>(null);
  const prepare = () => {
    const fen = t.current.fen;
    // Inside the course, its own move is the answer: Stockfish is only asked outside of it
    if (before.current?.fen !== fen) before.current = { fen, result: analyse(fen, sansNow()) };
  };

  const finish = () => {
    if (t.getStatus().isCheckmate) soundEngine.playGameEnd(turnOf(t.current.fen) !== side);
    setPeek(null);
    setAdvice(null);
    setPhase("over");
  };

  const reply = async (said?: string) => {
    setPhase("theirs");
    setAdvice(null);
    const here = t.current;
    const known = inBook(book, here.fen);
    const legal = t.getLegalDests();
    const isLegal = (u: string) => !!legal.get(u.slice(0, 2))?.includes(u.slice(2, 4));
    const [real] = await Promise.all([amateurMoves(here.fen).then((m) => drawMove(m, isLegal), () => null), new Promise((r) => setTimeout(r, 650))]);
    let uci = real?.uci;
    if (!uci) uci = (await orNull(fetchBotMove(serverUrl, here.fen, sansNow(), { engine: "stockfish17", elo: 1300, adaptive: false, playstyle: "human_balanced" })))?.uci;
    if (!alive.current || t.current !== here) return;
    if (!uci || !isLegal(uci)) {
      const all = [...legal].flatMap(([from, tos]) => tos.map((to) => from + to));
      uci = all[Math.floor(Math.random() * all.length)]!;
    }
    // A pawn on the last rank without its piece (random fallback): a queen
    const node = t.playUci(uci) ?? t.playUci(`${uci}q`);
    if (!node?.san) return finish();
    moveSound(node);
    const move = numbered(node.san, here.fen);
    const share = real ? Math.max(1, Math.round(real.share)) : null;
    if (known && !inBook(book, node.fen)) {
      deviations.current.push({ move, share });
      setLine({ mood: "surprised", text: `Il sort du cours : ${move}${share ? `, joué par ${share} % des joueurs ici` : ""}. Pense au plan, pas à la ligne.` });
    } else if (real) setLine({ mood: "neutral", text: `${said ? `${said} ` : ""}${move}, joué par ${share} % des joueurs ici.` });
    else if (!botTold.current) {
      botTold.current = true;
      setLine({ mood: "neutral", text: "Plus assez de parties connues ici : un bot de 1 300 prend la suite." });
    } else setLine({ mood: "neutral", text: said ?? "À toi." });
    setTick((n) => n + 1);
    if (t.getStatus().isGameOver) return finish();
    setPhase("mine");
  };

  useEffect(() => {
    if (phase === "theirs" && count.mine === 0) void reply();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (phase === "mine" && !engineOff && !book.taught.has(samePosition(t.current.fen))) prepare();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, t.current.id]);

  const goOn = (said?: string) => {
    if (count.mine + 1 >= LENGTH || t.getStatus().isGameOver) finish();
    else void reply(said);
  };

  const play = async (uci: string) => {
    if (phase !== "mine") return;
    const from = t.current;
    const node = t.playUci(uci);
    if (!node?.san) return;
    moveSound(node);
    const known = inBook(book, node.fen);
    const taught = book.taught.get(samePosition(from.fen));
    setCount((c) => ({ mine: c.mine + 1, book: c.book + (known ? 1 : 0) }));
    if (known || t.getStatus().isGameOver) return goOn();
    const lesson = taught && taught.uci !== node.uci ? `Le cours joue ${frenchSan(taught.san)} ici` : null;
    if (engineOff) return goOn(lesson ? `${lesson}.` : undefined);

    setPhase("judged");
    const sans = sansNow();
    const [was, now] = await Promise.all([before.current?.fen === from.fen ? before.current.result : analyse(from.fen, sans.slice(0, -1)), analyse(node.fen, sans)]);
    if (!alive.current || t.current !== node) return;
    if (!was || !now) {
      setEngineOff(true);
      return goOn(lesson ? `${lesson}.` : undefined);
    }
    const mine = (w: number) => (side === "white" ? w : 100 - w);
    const kind = classifyWinPercentDrop(mine(was.winPercentWhite), mine(now.winPercentWhite));
    const best = was.lines[0];
    if ((kind === "mistake" || kind === "blunder") && best && best.bestUci !== node.uci) {
      const answer = now.lines[0];
      mistakes.current.push({ move: numbered(node.san, from.fen), better: frenchSan(best.bestSan), takenBack: false });
      setAdvice({ best: best.bestUci, ...(answer ? { reply: answer.bestUci } : {}) });
      setLine({
        mood: "worried",
        text: `${kind === "blunder" ? "Ce coup coûte cher" : "Ce coup laisse filer ta position"}${answer ? ` : il a ${frenchSan(answer.bestSan)}` : ""}. ${frenchSan(best.bestSan)} était meilleur.`,
      });
      setPhase("wrong");
      return;
    }
    goOn(lesson ? `${lesson}, mais ton coup tient aussi.` : undefined);
  };

  const takeBack = () => {
    mistakes.current[mistakes.current.length - 1]!.takenBack = true;
    t.goBack();
    setCount((c) => ({ ...c, mine: c.mine - 1 }));
    setAdvice(null);
    setLine({ mood: "neutral", text: "Reprends. La flèche a disparu, l'idée doit rester." });
    setPhase("mine");
  };

  // ------------------------------------------------------------------------------------- Board

  const node = t.current;
  const moves = t.getPathToCurrent().flatMap((n) => (n.san && n.uci ? [{ san: n.san, uci: n.uci, fen: n.fen, ply: n.ply }] : []));
  const looking = peek !== null && peek < moves.length - 1;
  const shown = looking ? moves[peek] : moves.at(-1);
  const fen = looking ? (shown?.fen ?? t.root.fen) : node.fen;
  const canMove = phase === "mine" && !looking;
  const dests = useMemo(() => (canMove ? t.getLegalDests() : NONE), [canMove, t, node.id]);
  const shapes = useMemo<BoardArrowShape[]>(() => {
    if (!advice || looking) return [];
    const arrow = (uci: string, brush: "green" | "red"): BoardArrowShape => ({ orig: uci.slice(0, 2), dest: uci.slice(2, 4), brush });
    return [arrow(advice.best, "green"), ...(advice.reply ? [arrow(advice.reply, "red")] : [])];
  }, [advice, looking]);
  const pick = (i: number) => setPeek(i >= moves.length - 1 ? null : i);
  useEffect(() => setPeek(null), [node.id]);
  const onKey = useRef<(e: KeyboardEvent) => void>(() => {});
  onKey.current = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "ArrowLeft") setPeek(Math.max(-1, (looking ? peek : moves.length - 1) - 1));
    else if (e.key === "ArrowRight" && looking) pick(peek + 1);
    else return;
    e.preventDefault();
  };
  useEffect(() => {
    const listen = (e: KeyboardEvent) => onKey.current(e);
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, []);

  const primary = "w-full flex items-center justify-center gap-2 px-4 h-[3.25rem] rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold transition-colors";
  const secondary = "w-full flex items-center justify-center gap-2 px-4 h-[3.25rem] rounded-xl bg-zinc-800 hover:bg-zinc-700 font-semibold text-zinc-100 transition-colors";
  const reread = phase === "over" ? lessonToReread(book, moves.slice(Math.max(0, startPly - 1)).map((m) => m.fen)) : null;
  const left = LENGTH - count.mine;

  return (
    <main className="lesson w-full max-w-[1500px] mx-auto lg:px-6 lg:py-6 flex flex-col lg:flex-row lg:gap-8 items-stretch lg:items-start justify-center">
      <header className="lg:hidden px-4 py-3 flex items-baseline justify-between gap-3">
        <h1 className="font-semibold text-white truncate">Partie surprise</h1>
        {phase !== "over" && <span className="text-sm text-zinc-300 whitespace-nowrap">encore {plural(left, "coup")}</span>}
      </header>
      <div className="self-center lg:self-start shrink-0 max-w-full">
        <Board2D
          fen={fen}
          turnColor={turnOf(fen)}
          movableColor={canMove ? side : "none"}
          orientation={side}
          dests={dests}
          lastMove={shown ? [shown.uci.slice(0, 2), shown.uci.slice(2, 4)] : undefined}
          isCheck={!looking && t.getStatus().isCheck}
          theme={look.theme}
          coordinates={look.coordinates}
          showDests={look.showDests}
          highlightLastMove={look.highlightLastMove}
          animationMs={look.animationMs}
          autoQueen={look.autoQueen}
          autoShapes={shapes}
          badge={phase === "wrong" && !looking && node.uci ? { square: node.uci.slice(2, 4), kind: "mistake" } : undefined}
          onMove={(u) => void play(u)}
        />
      </div>

      <aside className="flex-1 lg:flex-none w-full max-w-xl lg:w-96 self-center lg:self-start flex flex-col gap-4 px-4 lg:px-0 pt-3 lg:pt-0">
        <header className="hidden lg:block space-y-1">
          <p className="text-sm text-zinc-400">{course.title}</p>
          <h1 className="font-display text-2xl leading-tight text-white">Partie surprise</h1>
          {phase !== "over" && <p className="text-sm text-zinc-300">Encore {plural(left, "coup")} à jouer</p>}
        </header>

        {phase === "over" ? (
          <section aria-label="Bilan de la partie" className="rounded-3xl bg-zinc-50 text-zinc-950 p-5 space-y-4">
            <div>
              <h2 className="font-display text-xl !text-zinc-950">
                {t.getStatus().isCheckmate ? (turnOf(node.fen) === side ? "Maté, mais instruit" : "Échec et mat") : "Le bilan"}
              </h2>
              <p className="text-zinc-700">
                {plural(count.book, "coup")} du cours sur {count.mine} {count.mine > 1 ? "joués" : "joué"}.
              </p>
            </div>
            <Facts
              title={deviations.current.length ? "Il est sorti du cours avec" : count.book < count.mine ? "C'est toi qui as quitté le cours en premier." : "Il n'est jamais sorti du cours."}
              items={deviations.current.map((d) => [d.move, d.share ? `${d.share} % des joueurs` : "le bot"])}
            />
            {!engineOff && (
              <Facts
                title={mistakes.current.length ? plural(mistakes.current.length, "erreur") : "Aucune erreur nette d'après Stockfish."}
                items={mistakes.current.map((m) => [m.move, `mieux : ${m.better}${m.takenBack ? ", repris" : ""}`])}
              />
            )}
            <div className="space-y-2">
              {reread !== null && (
                <button type="button" onClick={() => onLesson(reread)} className={`${primary} !h-auto min-h-[3.25rem] py-2.5 text-left leading-snug`}>
                  <BookOpen className="w-4 h-4 shrink-0" /> <span>Relire « {course.lessons[reread]!.title} »</span>
                </button>
              )}
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={onAgain} className={`${secondary} !px-2 text-sm`}>
                  <RotateCcw className="w-4 h-4" /> Rejouer
                </button>
                <button type="button" onClick={onExit} className={`${secondary} !px-2 text-sm`}>
                  Le cours
                </button>
              </div>
            </div>
          </section>
        ) : (
          <>
            <div className="lg:min-h-[9.5rem]">
              <AureleSays line={line} />
            </div>
            <p className="text-sm text-zinc-400 min-h-5" role="status">
              {phase === "judged" ? "Stockfish regarde ton coup…" : phase === "theirs" ? "L'adversaire réfléchit…" : engineOff ? "Stockfish est injoignable : la partie continue sans correction." : ""}
            </p>
            <MoveLine
              moves={moves}
              current={looking ? peek : moves.length - 1}
              onPick={pick}
              label="Coups de la partie"
              className="order-last overflow-x-auto lg:flex-wrap lg:overflow-y-auto lg:max-h-40 [scrollbar-width:none] -mx-4 px-4 lg:mx-0 lg:px-0"
            />
          </>
        )}

        {phase !== "over" && (
          <div className="sticky bottom-0 z-10 mt-auto lg:mt-0 lg:static -mx-4 px-4 lg:mx-0 lg:px-0 pt-2 pb-3 lg:py-0 bg-zinc-950 lg:bg-transparent">
            {looking ? (
              <button type="button" onClick={() => setPeek(null)} className={secondary}>
                <ArrowRight className="w-4 h-4" /> Revenir à la position
              </button>
            ) : phase === "wrong" ? (
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={takeBack} className={`${primary} !px-2`}>
                  <Undo2 className="w-4 h-4" /> Reprendre
                </button>
                <button type="button" onClick={() => goOnAfterMistake()} className={`${secondary} !px-2`}>
                  Continuer
                </button>
              </div>
            ) : (
              <button type="button" onClick={finish} disabled={phase !== "mine" || count.mine === 0} className={`${secondary} disabled:opacity-40`}>
                Arrêter et voir le bilan
              </button>
            )}
          </div>
        )}
      </aside>
    </main>
  );

  function goOnAfterMistake() {
    // The move is already counted here
    if (count.mine >= LENGTH) finish();
    else void reply();
  }
}

function Facts({ title, items }: { title: string; items: Array<[string, string]> }) {
  return (
    <div>
      <h3 className="font-semibold text-zinc-950">{title}</h3>
      {items.length > 0 && (
        <ul className="mt-1 divide-y divide-zinc-950/10">
          {items.map(([move, note], i) => (
            <li key={i} className="flex justify-between gap-3 py-1.5 text-sm">
              <b>{move}</b>
              <span className="text-zinc-700 text-right">{note}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
