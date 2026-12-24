import { useCallback, useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Play, Search, SlidersHorizontal, X } from "lucide-react";
import type { SavedGameRecord } from "../../bridge/storage";
import { MiniBoard } from "../MiniBoard";
import type { BoardLook } from "../puzzles/PuzzlePlayer";
import { cardFen, findCourses, lastWorked, NO_FILTERS, sectionsOf, suggestFromGames, courseState, type CourseState, type Filters, type Hit, type OpeningFilter, type Sort } from "./catalogue";
import { CourseCard } from "./CourseCard";
import { CoursePage } from "./CoursePage";
import { COURSES } from "./courses";
import { INITIAL_FEN } from "@gambitlab/chess-core";
import { LessonPlayer } from "./LessonPlayer";
import { plural } from "./parts";
import { loadProgress, markLessonDone, nextLessonIndex, type LessonProgress } from "./progress";
import { buildReview, dayOf, dueLines, gradeLine, isExtra, lineKey, lineOf, loadRepertoire, nextDue, noteLineless, saveRepertoire, toggleStar, type Repertoire } from "./repertoire";
import { RepertoirePanel } from "./RepertoirePanel";
import { SurpriseGame } from "./SurpriseGame";
import { CATEGORIES, LEVELS, OPENING_GROUPS, type Course, type LessonLevel, type MoveStep } from "./types";

/** What the Cours screen shows. Kept in the browser history, so Back works as everywhere else. */
export type LessonsView = { at: "list" } | { at: "course"; course: string } | { at: "lesson"; course: string; index: number } | { at: "surprise"; course: string } | { at: "review" };
type Entry = LessonsView & {
  /** Steps taken inside this screen: 0 when it was opened straight on this view */
  steps: number;
};

const byId = (id: string) => COURSES.find((c) => c.id === id);
const entryNow = (): Entry | null => (window.history.state as { lessons?: Entry } | null)?.lessons ?? null;
const writeEntry = (e: Entry, how: "pushState" | "replaceState") => window.history[how]({ ...(window.history.state as object | null), lessons: e }, "", window.location.pathname);

/** The catalogue as it was left, for the next visit of the session */
let left: { filters: Filters; expanded: string[]; scroll: number } = { filters: NO_FILTERS, expanded: [], scroll: 0 };

/** Cards of a section shown before "Tout voir" */
const PEEK = 6;

/**
 * Entraînement › Cours: the catalogue, the page of a course, its lessons with Maître Aurèle, the
 * review of the day and the surprise games.
 */
export function LessonsScreen({
  look,
  serverUrl,
  games = [],
  start,
  onPlayBot,
}: {
  look: BoardLook;
  serverUrl?: string;
  /** To suggest the openings the player meets */
  games?: SavedGameRecord[];
  /** Opened straight on a course, a lesson or the review */
  start?: LessonsView | null;
  onPlayBot?: (fen: string, side: "white" | "black") => void;
}) {
  const [progress, setProgress] = useState<LessonProgress>(loadProgress);
  const [repertoire, setRepertoire] = useState<Repertoire>(loadRepertoire);
  const [view, setView] = useState<Entry>(() => entryNow() ?? { ...(start ?? { at: "list" as const }), steps: 0 });
  const root = useRef<HTMLDivElement | null>(null);
  const listScroll = useRef(left.scroll);

  useEffect(() => {
    if (!entryNow()) writeEntry(view, "replaceState");
    const onPop = () => {
      const e = entryNow();
      if (e) setView(e);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const go = useCallback((next: LessonsView, replace = false) => {
    const e: Entry = { ...next, steps: (entryNow()?.steps ?? 0) + (replace ? 0 : 1) };
    writeEntry(e, replace ? "replaceState" : "pushState");
    setView(e);
  }, []);
  /** Back to where this view was opened from; a view opened from another screen leads to `parent` */
  const leave = useCallback(
    (parent: LessonsView) => {
      if ((entryNow()?.steps ?? 0) > 0) window.history.back();
      else go(parent, true);
    },
    [go],
  );

  // The catalogue comes back where it was; everything else opens at its top
  const key = view.at === "list" || view.at === "review" ? view.at : `${view.at}:${view.course}:${"index" in view ? view.index : ""}`;
  useLayoutEffect(() => {
    const el = root.current?.closest(".app-scroll");
    if (!el) return;
    el.scrollTo(0, view.at === "list" ? listScroll.current : 0);
    if (view.at !== "list") return;
    const onScroll = () => {
      listScroll.current = left.scroll = el.scrollTop;
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const today = dayOf(Date.now());
  const updateLines = useCallback((change: (r: Repertoire) => Repertoire) => setRepertoire((r) => saveRepertoire(change(r))), []);
  const star = useCallback(
    (c: Course) =>
      updateLines((r) => {
        const done = loadProgress().done;
        return noteLineless(toggleStar(r, c.id), c.lessons.filter((l) => done[l.id] && !isExtra(c, l)));
      }),
    [updateLines],
  );
  const openCourse = useCallback((c: Course) => go({ at: "course", course: c.id }), [go]);

  /** Built when the review opens, and kept while it runs whatever the answers change */
  const review = useMemo(() => {
    if (view.at !== "review") return null;
    const r = loadRepertoire();
    return buildReview(dueLines(r, loadProgress(), COURSES, dayOf(Date.now())));
  }, [view.at]);
  useEffect(() => {
    if (review?.without.length) updateLines((r) => ({ ...r, lines: { ...r.lines, ...Object.fromEntries(review.without.map((id) => [id, null])) } }));
  }, [review, updateLines]);
  const [score, setScore] = useState<{ known: string[]; missed: string[] }>({ known: [], missed: [] });
  useEffect(() => setScore({ known: [], missed: [] }), [review]);

  /** Any line played from memory counts, in its lesson as in the review of the course */
  const gradeInCourse = (course: Course, lessonId: string, step: MoveStep, clean: boolean) => {
    if (step.fen !== INITIAL_FEN || !course.side) return;
    const lesson = course.lessons.find((l) => l.id === lessonId);
    const owner = lesson && !isExtra(course, lesson) ? lesson : course.lessons.find((l) => !isExtra(course, l) && lineKeyOf(l) === lineKey(step));
    if (owner) updateLines((r) => gradeLine(r, owner.id, clean, today));
  };

  const course = "course" in view ? byId(view.course) : undefined;
  let body: JSX.Element | null = null;

  if (view.at === "review") {
    body = review?.lesson ? (
      <LessonPlayer
        key="review"
        lesson={review.lesson}
        serverUrl={serverUrl}
        courseTitle="Mon répertoire"
        look={look}
        exitLabel="Les cours"
        onExit={() => leave({ at: "list" })}
        onComplete={() => {}}
        onStep={(i, _step, clean) => {
          const id = review.ids[i]!;
          // A line learned before it was ever noted here has waited its first day already
          updateLines((r) => gradeLine(r.lines[id] ? r : { ...r, lines: { ...r.lines, [id]: { box: 0, due: today } } }, id, clean, today));
          setScore((s) => ({ known: clean ? [...s.known, id] : s.known, missed: clean ? s.missed : [...s.missed, id] }));
        }}
        ending={{
          title: "Révision terminée",
          text:
            score.missed.length === 0
              ? `${plural(score.known.length, "ligne sue", "lignes sues")} sans une faute. Elles reviendront plus tard, de plus en plus rarement.`
              : `${plural(score.known.length, "ligne sue", "lignes sues")}, ${score.missed.length} à revoir demain.`,
        }}
      />
    ) : (
      <main className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl text-white">Rien à réviser aujourd'hui</h1>
        <p className="text-zinc-300">Les lignes reviennent le jour où tu commences à les oublier. En attendant, une leçon de plus en ajoutera une.</p>
        <button type="button" onClick={() => leave({ at: "list" })} className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold">
          Voir les cours
        </button>
      </main>
    );
  } else if (view.at === "lesson" && course?.lessons[view.index]) {
    const lesson = course.lessons[view.index]!;
    const next = course.lessons[view.index + 1];
    body = (
      <LessonPlayer
        key={lesson.id}
        lesson={lesson}
        serverUrl={serverUrl}
        courseTitle={course.title}
        place={`Leçon ${view.index + 1} sur ${course.lessons.length}`}
        opening={course.moves}
        look={look}
        exitLabel="Le cours"
        onExit={() => leave({ at: "course", course: course.id })}
        onComplete={(perfect) => {
          setProgress((p) => markLessonDone(p, lesson.id, perfect));
          if (course.side) updateLines((r) => noteLineless(r, [lesson]));
        }}
        onStep={(_i, step, clean) => gradeInCourse(course, lesson.id, step, clean)}
        onNext={next ? () => go({ at: "lesson", course: course.id, index: view.index + 1 }, true) : undefined}
        nextTitle={next?.title}
      />
    );
  } else if (view.at === "surprise" && course?.moves) {
    body = (
      <SurpriseGame
        course={course}
        look={look}
        serverUrl={serverUrl ?? ""}
        onExit={() => leave({ at: "course", course: course.id })}
        onLesson={(index) => go({ at: "lesson", course: course.id, index }, true)}
      />
    );
  } else if (course) {
    body = (
      <CoursePage
        key={course.id}
        course={course}
        progress={progress}
        look={look}
        starred={repertoire.stars.includes(course.id)}
        onStar={() => star(course)}
        onLesson={(index) => go({ at: "lesson", course: course.id, index })}
        onSurprise={() => go({ at: "surprise", course: course.id })}
        onPlayBot={onPlayBot && course.side ? () => onPlayBot(cardFen(course), course.side!) : undefined}
      />
    );
  } else {
    body = (
      <Catalogue
        progress={progress}
        repertoire={repertoire}
        today={today}
        games={games}
        look={look}
        onOpen={openCourse}
        onStar={star}
        onLesson={(c, index) => go({ at: "lesson", course: c.id, index })}
        onReview={() => go({ at: "review" })}
      />
    );
  }
  return <div ref={root}>{body}</div>;
}

const keys = new WeakMap<Course["lessons"][number], string>();
function lineKeyOf(lesson: Course["lessons"][number]): string {
  let k = keys.get(lesson);
  if (k === undefined) {
    const line = lineOf(lesson);
    keys.set(lesson, (k = line ? lineKey(line) : ""));
  }
  return k;
}

// ------------------------------------------------------------------------------------ Catalogue

function Catalogue({
  progress,
  repertoire,
  today,
  games,
  look,
  onOpen,
  onStar,
  onLesson,
  onReview,
}: {
  progress: LessonProgress;
  repertoire: Repertoire;
  today: number;
  games: SavedGameRecord[];
  look: BoardLook;
  onOpen: (c: Course) => void;
  onStar: (c: Course) => void;
  onLesson: (c: Course, index: number) => void;
  onReview: () => void;
}) {
  const [filters, setFilters] = useState<Filters>(left.filters);
  const [expanded, setExpanded] = useState<string[]>(left.expanded);
  const [more, setMore] = useState(false);
  const results = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    left = { ...left, filters, expanded };
  }, [filters, expanded]);
  const set = (patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch }));

  const query = useDeferredValue(filters.query);
  const hits = useMemo(() => findCourses(COURSES, { ...filters, query }, progress), [filters, query, progress]);
  // Named sections while browsing; a plain list once something precise is asked
  const flat = query.trim() !== "" || filters.sort !== "path";
  const sections = useMemo(() => (flat ? [] : sectionsOf(hits)), [flat, hits]);
  const narrowed = !!(filters.level || filters.state || filters.opening || filters.category);
  const filterCount = [filters.level, filters.state, filters.opening, filters.sort !== "path"].filter(Boolean).length;

  const doing = useMemo(() => COURSES.filter((c) => !c.soon && courseState(c, progress) === "doing").sort((a, b) => lastWorked(b, progress) - lastWorked(a, progress)), [progress]);
  const suggestions = useMemo(() => suggestFromGames(COURSES, games.filter((g) => !g.inProgress).slice(0, 150), progress), [games, progress]);
  const starred = useMemo(() => repertoire.stars.map(byId).filter((c): c is Course => !!c), [repertoire.stars]);
  const due = useMemo(() => dueLines(repertoire, progress, COURSES, today).length, [repertoire, progress, today]);
  const upcoming = useMemo(() => nextDue(repertoire, progress, COURSES), [repertoire, progress]);
  const doneOf = (c: Course) => c.lessons.reduce((n, l) => n + (progress.done[l.id] ? 1 : 0), 0);
  const counts = useMemo(() => new Map(CATEGORIES.map((c) => [c.id, COURSES.filter((x) => x.category === c.id).length])), []);

  const card = (h: Hit) => (
    <CourseCard
      key={h.course.id}
      course={h.course}
      done={doneOf(h.course)}
      theme={look.theme}
      starred={repertoire.stars.includes(h.course.id)}
      found={h.lesson === undefined ? undefined : h.course.lessons[h.lesson]?.title}
      onOpen={onOpen}
      onStar={onStar}
    />
  );
  const grid = "grid gap-3 md:grid-cols-2 xl:grid-cols-3";

  return (
    <main className="w-full max-w-6xl 2xl:max-w-7xl mx-auto px-4 lg:px-6 py-5 lg:py-8 space-y-7">
      <h1 className="sr-only sm:not-sr-only font-display text-3xl lg:text-4xl text-white">Cours</h1>

      <div className="!mt-0 sm:!mt-7 grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <Resume doing={doing} suggestions={suggestions} progress={progress} look={look} onOpen={onOpen} onLesson={onLesson} />
        <RepertoirePanel
          starred={starred}
          due={due}
          nextIn={upcoming === null ? null : upcoming - today}
          theme={look.theme}
          onReview={onReview}
          onOpen={onOpen}
          onChoose={(side) => {
            setFilters({ ...NO_FILTERS, category: "openings", opening: side });
            requestAnimationFrame(() => results.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
          }}
        />
      </div>

      <div ref={results} className="space-y-5 min-h-[calc(100dvh-8rem)]">
        <div role="search" className="sticky top-0 z-20 -mx-4 px-4 lg:-mx-6 lg:px-6 py-3 space-y-3 bg-zinc-950/95 border-b border-white/10">
          <div className="flex gap-2">
            <label className="relative flex-1 min-w-0">
              <span className="sr-only">Chercher un cours, une leçon ou des coups</span>
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
              <input
                type="search"
                enterKeyHint="search"
                value={filters.query}
                onChange={(e) => {
                  set({ query: e.target.value });
                  // The answers show under the field: bring them up as the first letter is typed
                  if (!filters.query) results.current?.scrollIntoView({ block: "start" });
                }}
                onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
                placeholder="Un nom, ou e4 c5"
                className="w-full h-12 rounded-xl bg-zinc-900 border border-white/15 pl-10 pr-11 text-base text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-500 [&::-webkit-search-cancel-button]:hidden"
              />
              {filters.query && (
                <button type="button" aria-label="Effacer la recherche" onClick={() => set({ query: "" })} className="absolute right-1 top-1 w-10 h-10 grid place-items-center rounded-lg text-zinc-400 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              )}
            </label>
            <button
              type="button"
              aria-expanded={more}
              onClick={() => setMore(!more)}
              className="lg:hidden h-12 px-3.5 rounded-xl bg-zinc-900 border border-white/15 text-sm font-semibold text-zinc-200 inline-flex items-center gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" /> Filtres
              {filterCount > 0 && <span className="min-w-5 h-5 px-1 rounded-full bg-amber-500 text-white text-xs grid place-items-center">{filterCount}</span>}
            </button>
            <div className="hidden lg:flex gap-2">
              <Selects filters={filters} set={set} />
            </div>
          </div>
          {more && (
            <div className="lg:hidden grid grid-cols-2 gap-2">
              <Selects filters={filters} set={set} />
            </div>
          )}
          <div className="flex gap-1.5 overflow-x-auto -mx-4 px-4 lg:mx-0 lg:px-0 [scrollbar-width:none]" role="group" aria-label="Thème">
            <Tab on={!filters.category} onClick={() => set({ category: null, opening: null })}>
              Tout
            </Tab>
            {CATEGORIES.filter((c) => counts.get(c.id)).map((c) => (
              <Tab key={c.id} on={filters.category === c.id} onClick={() => set({ category: c.id, opening: null })}>
                {c.label} <span className={`tabular-nums font-normal ${filters.category === c.id ? "text-white/80" : "text-zinc-500"}`}>{counts.get(c.id)}</span>
              </Tab>
            ))}
          </div>
        </div>

        <p className={flat || narrowed ? "flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-300" : "sr-only"}>
          <span role="status">{hits.length === 0 ? "Aucun cours trouvé" : `${hits.length} cours`}</span>
          {(flat || narrowed) && (
            <button type="button" onClick={() => setFilters(NO_FILTERS)} className="underline underline-offset-4 decoration-zinc-600 hover:decoration-white hover:text-white">
              Tout afficher
            </button>
          )}
        </p>

        {hits.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 px-5 py-10 text-center space-y-1">
            <p className="font-semibold text-white">Rien dans la cave sous ce nom.</p>
            <p className="text-sm text-zinc-400">Essaie un nom d'ouverture, un thème, ou les premiers coups : « d4 Cf6 c4 ».</p>
          </div>
        ) : flat ? (
          <ul className={grid}>{hits.map(card)}</ul>
        ) : (
          <div className="space-y-9">
            {sections.map((s) => {
              const all = narrowed || expanded.includes(s.id) || s.hits.length <= PEEK + 2;
              return (
                <section key={s.id} aria-labelledby={`rayon-${s.id}`} className="space-y-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 id={`rayon-${s.id}`} className="font-display text-xl lg:text-2xl text-white">
                      {s.label}
                    </h2>
                    <span className="text-sm text-zinc-400 tabular-nums whitespace-nowrap">{s.hits.length} cours</span>
                  </div>
                  <ul className={grid}>{(all ? s.hits : s.hits.slice(0, PEEK)).map(card)}</ul>
                  {!all && (
                    <button
                      type="button"
                      onClick={() => setExpanded((e) => [...e, s.id])}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 h-11 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-sm font-semibold text-zinc-100 transition-colors"
                    >
                      Voir les {s.hits.length - PEEK} autres <ChevronDown className="w-4 h-4" />
                    </button>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

/** Where to go on: the last course worked on, else the opening that costs points, else the rules. */
function Resume({
  doing,
  suggestions,
  progress,
  look,
  onOpen,
  onLesson,
}: {
  doing: Course[];
  suggestions: ReturnType<typeof suggestFromGames>;
  progress: LessonProgress;
  look: BoardLook;
  onOpen: (c: Course) => void;
  onLesson: (c: Course, index: number) => void;
}) {
  const advice = suggestions[0];
  const main = doing[0] ?? advice?.course ?? COURSES[0]!;
  const started = doing.length > 0;
  const index = nextLessonIndex(main, progress);
  const lesson = main.lessons[index]!;
  const done = main.lessons.filter((l) => progress.done[l.id]).length;
  const others = started ? doing.slice(1, 4) : [];
  // What the games say, whatever is being read
  const tips = suggestions.filter((s) => s.course !== main && !others.includes(s.course)).slice(0, started ? 2 : 3);
  return (
    <section aria-labelledby="reprendre" className="rounded-3xl bg-zinc-50 text-zinc-950 p-4 sm:p-6 flex flex-col gap-5">
      <div className="flex gap-4 sm:gap-6">
        <button type="button" onClick={() => onOpen(main)} aria-label={`Voir le cours ${main.title}`} className="w-28 sm:w-48 shrink-0 self-start rounded-lg focus-visible:outline-amber-600">
          <MiniBoard fen={cardFen(main)} theme={look.theme} flipped={main.side === "black"} />
        </button>
        <div className="flex-1 min-w-0 flex flex-col gap-2">
          <h2 id="reprendre" className="font-display text-xl sm:text-3xl leading-tight !text-zinc-950 text-balance">
            {main.title}
          </h2>
          <p className="text-sm sm:text-base text-zinc-700">
            {started ? (
              <>
                Leçon {index + 1} : <b className="text-zinc-950">{lesson.title}</b>
              </>
            ) : advice ? (
              `Tu l'as eue dans ${plural(advice.games, "partie")}, pour ${Math.round(advice.points * 100)} % des points. ${plural(main.lessons.length, "leçon")} pour faire mieux.`
            ) : (
              main.description
            )}
          </p>
          {started && (
            <div className="hidden sm:flex items-center gap-3 max-w-xs" role="img" aria-label={`${done} leçons sur ${main.lessons.length}`}>
              <span className="h-1.5 flex-1 rounded-full bg-zinc-950/15 overflow-hidden">
                <span className="block h-full bg-amber-500" style={{ width: `${(done / main.lessons.length) * 100}%` }} />
              </span>
              <span className="text-sm tabular-nums text-zinc-700">
                {done}/{main.lessons.length}
              </span>
            </div>
          )}
          <button
            type="button"
            onClick={() => onLesson(main, index)}
            className="hidden sm:inline-flex self-start mt-auto items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold transition-colors"
          >
            <Play className="w-4 h-4 fill-current" /> {started ? "Reprendre" : "Commencer"}
          </button>
        </div>
      </div>
      <button
        type="button"
        onClick={() => onLesson(main, index)}
        className="sm:hidden flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold"
      >
        <Play className="w-4 h-4 fill-current" /> {started ? "Reprendre" : "Commencer"}
      </button>
      {(others.length > 0 || tips.length > 0) && (
        <div className="mt-auto pt-4 border-t border-zinc-950/10 grid gap-3 sm:grid-cols-2">
          {others.length > 0 && <Shortcuts title="Aussi en cours" items={others.map((c) => ({ course: c, note: `${c.lessons.filter((l) => progress.done[l.id]).length}/${c.lessons.length}` }))} onOpen={onOpen} />}
          {tips.length > 0 && <Shortcuts title="Vu dans tes parties" items={tips.map((s) => ({ course: s.course, note: `${Math.round(s.points * 100)} % en ${plural(s.games, "partie")}` }))} onOpen={onOpen} />}
        </div>
      )}
    </section>
  );
}

function Shortcuts({ title, items, onOpen }: { title: string; items: Array<{ course: Course; note: string }>; onOpen: (c: Course) => void }) {
  return (
    <div className="min-w-0">
      <h3 className="text-sm font-semibold text-zinc-600">{title}</h3>
      <ul>
        {items.map(({ course, note }) => (
          <li key={course.id}>
            <button type="button" onClick={() => onOpen(course)} className="w-full flex items-baseline justify-between gap-3 py-1.5 text-left font-semibold text-zinc-950 hover:text-amber-600 transition-colors">
              <span className="truncate">{course.title}</span>
              <span className="text-sm font-normal tabular-nums text-zinc-600 whitespace-nowrap">{note}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Tab({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`shrink-0 whitespace-nowrap rounded-xl px-3.5 h-10 text-sm font-semibold transition-colors ${on ? "bg-amber-500 text-white" : "bg-zinc-900 text-zinc-200 hover:bg-zinc-800"}`}
    >
      {children}
    </button>
  );
}

const SIDES: Array<[OpeningFilter, string]> = [["white", "Avec les Blancs"], ["black", "Avec les Noirs"], ...OPENING_GROUPS.map((g): [OpeningFilter, string] => [g.id, g.label])];
const STATES: Array<[CourseState, string]> = [["todo", "À commencer"], ["doing", "En cours"], ["done", "Terminés"]];
const SORTS: Array<[Sort, string]> = [["path", "Par rayon"], ["name", "Par nom"], ["level", "Par niveau"], ["recent", "Derniers ouverts"]];

function Selects({ filters, set }: { filters: Filters; set: (p: Partial<Filters>) => void }) {
  const cls = (on: boolean) => `h-12 min-w-0 rounded-xl bg-zinc-900 border pl-3 text-sm font-semibold truncate focus:outline-none focus-visible:border-amber-500 ${on ? "border-amber-500 text-white" : "border-white/15 text-zinc-200"}`;
  return (
    <>
      <select aria-label="Niveau" className={cls(!!filters.level)} value={filters.level ?? ""} onChange={(e) => set({ level: (e.target.value || null) as LessonLevel | null })}>
        <option value="">Tous niveaux</option>
        {LEVELS.map((l) => (
          <option key={l.id} value={l.id}>
            {l.label}
          </option>
        ))}
      </select>
      <select
        aria-label="Camp et ouverture"
        className={cls(!!filters.opening)}
        value={filters.opening ?? ""}
        onChange={(e) => set(e.target.value ? { opening: e.target.value as OpeningFilter, category: "openings" } : { opening: null })}
      >
        <option value="">Blancs et noirs</option>
        {SIDES.map(([id, label]) => (
          <option key={id} value={id}>
            {label}
          </option>
        ))}
      </select>
      <select aria-label="Avancement" className={cls(!!filters.state)} value={filters.state ?? ""} onChange={(e) => set({ state: (e.target.value || null) as CourseState | null })}>
        <option value="">Finis ou non</option>
        {STATES.map(([id, label]) => (
          <option key={id} value={id}>
            {label}
          </option>
        ))}
      </select>
      <select aria-label="Tri" className={cls(filters.sort !== "path")} value={filters.sort} onChange={(e) => set({ sort: e.target.value as Sort })}>
        {SORTS.map(([id, label]) => (
          <option key={id} value={id}>
            {label}
          </option>
        ))}
      </select>
    </>
  );
}
