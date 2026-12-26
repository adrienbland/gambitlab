import { useMemo, useState } from "react";
import { menuProps } from "./ContextMenu";
import { copyTextUniversal } from "../bridge/clipboard";
import { Copy as CopyIcon, Eye as EyeIcon, Play as PlayIcon, Trash2 as TrashIcon } from "lucide-react";
import type { BotPlaystyle } from "@gambitlab/protocol";
import { BotPortrait } from "./bots/BotPortrait";
import { PERSONAS } from "./bots/personas";
import { BotFace } from "./bots/BotFace";
const BOT_NAMES = Object.fromEntries(Object.values(PERSONAS).map((p) => [p.name, true]));
import { serverUrlNow } from "../bridge/serverUrl";
import { Bot, ChevronRight, FileUp, Globe, Play, Search, Trash2, Users, X } from "lucide-react";
import { INITIAL_FEN } from "@gambitlab/chess-core";
import type { GameMode, SavedGameRecord } from "../bridge/storage";
import type { BoardTheme } from "./Board2D";
import { MiniBoard } from "./MiniBoard";
import { playedLevel } from "./GameSummary";
import { cachedReviews } from "../bridge/reviewCache";
import { plain } from "./lessons/catalogue";
import { openingFamily } from "./lessons/gameReport";
import { plural } from "./lessons/parts";
import { dayOf } from "./lessons/repertoire";
import { OpeningTable, ResultBar } from "./OpeningTable";
import { Avatar, Btn, SideDot } from "./ui";

export const MODE_LABEL: Record<GameMode, string> = {
  bot: "Bot",
  multiplayer: "Multi",
  chesscom: "Chess.com",
  imported: "Importée",
};

/** Chess.com time controls, as stored in resultLabel */
const CADENCES = [
  ["bullet", "Bullet"],
  ["blitz", "Blitz"],
  ["rapid", "Rapide"],
  ["daily", "Correspondance"],
] as const;

const RESULT = {
  win: { label: "Victoire", text: "text-emerald-300", bar: "bg-emerald-500" },
  loss: { label: "Défaite", text: "text-loss-300", bar: "bg-loss-500" },
  draw: { label: "Nulle", text: "text-zinc-200", bar: "bg-zinc-400" },
} as const;

/** "Aujourd'hui à 14:05", "Hier à 09:30", "21 décembre": when a game was played. `short`: without the time */
export function playedWhen(g: Pick<SavedGameRecord, "timestamp" | "playedAt">, short = false): string {
  if (!g.timestamp) return g.playedAt;
  const at = new Date(g.timestamp);
  const now = new Date();
  const ago = dayOf(now.getTime()) - dayOf(g.timestamp);
  const time = short ? "" : ` à ${at.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}`;
  if (ago <= 0) return `Aujourd'hui${time}`;
  if (ago === 1) return `Hier${time}`;
  if (ago < 7) return `${at.toLocaleDateString("fr-FR", { weekday: "long" }).replace(/^./, (c) => c.toUpperCase())}${time}`;
  return at.toLocaleDateString("fr-FR", { day: "numeric", month: "long", ...(at.getFullYear() === now.getFullYear() ? {} : { year: "numeric" }) });
}

/** One game on one line: the final position, the opponent, the result. The whole row opens it. */
export function GameRow({ game, theme, fen, onOpen }: { game: SavedGameRecord; theme: BoardTheme; fen: string; onOpen: (g: SavedGameRecord) => void }) {
  const result = game.playerResult ? RESULT[game.playerResult] : null;
  const acc = myAccuracy(game);
  return (
    <button type="button" onClick={() => onOpen(game)} className="group w-full flex items-center gap-3.5 py-2.5 text-left">
      <span className="w-14 shrink-0">
        <MiniBoard fen={fen} theme={theme} flipped={game.playerColor === "black"} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 font-semibold text-white">
          {game.playerColor && <SideDot side={game.playerColor} />}
          <span className="truncate group-hover:underline underline-offset-4">{game.playerColor ? opponentOf(game) : `${game.whiteName} contre ${game.blackName}`}</span>
        </span>
        <span className="block text-sm text-zinc-400 truncate">{[game.openingName, MODE_LABEL[game.mode]].filter(Boolean).join(" · ")}</span>
      </span>
      <span className="shrink-0 text-right">
        <span className={`block text-sm font-bold ${result?.text ?? "text-zinc-200"}`}>{result?.label ?? game.resultLabel}</span>
        <span className="block text-sm text-zinc-400 tabular-nums">{acc === null ? "À analyser" : `${String(acc).replace(".", ",")} %`}</span>
      </span>
      <ChevronRight className="hidden sm:block w-5 h-5 shrink-0 text-zinc-500 group-hover:text-white" />
    </button>
  );
}

const MODE_ICON: Record<GameMode, typeof Bot> = { bot: Bot, multiplayer: Users, chesscom: Globe, imported: FileUp };

/** Opponent's side of the record: the name that is not the player's */
export const opponentOf = (g: SavedGameRecord) => (g.playerColor === "black" ? g.whiteName : g.blackName);

/** Round avatar of the opponent: the bot icon, or their initial on a colour of their own */
export function OpponentAvatar({ game, size = "w-7 h-7 text-xs" }: { game: SavedGameRecord; size?: string }) {
  const name = opponentOf(game) || "?";
  if (game.opponentAvatar) return <Avatar avatar={game.opponentAvatar.avatar} color={game.opponentAvatar.color} photo={game.opponentAvatar.photo} size={size} />;
  // A bot game: its resident's portrait (story bosses keep their name avatar)
  if (game.mode === "bot" && game.bot?.look) return <BotFace look={game.bot.look} className={size} />;
  const base = name.replace(/ \(\d+\)$/, "");
  if (game.mode === "bot" && game.bot && (base in BOT_NAMES || base.startsWith("Bot "))) return <BotPortrait playstyle={game.bot.playstyle as BotPlaystyle} elo={game.bot.elo} className={size} />;
  if (game.mode === "chesscom" && /^[A-Za-z0-9_-]{2,40}$/.test(name)) return <ChessComAvatar name={name} size={size} />;
  return <NameAvatar name={name} bot={game.mode === "bot"} size={size} />;
}

/** Players without a picture on Chess.com, so their initial shows at once next time */
const noPicture = new Set<string>();
/** The Chess.com picture of a player, through our server; the initial if there is none */
function ChessComAvatar({ name, size }: { name: string; size: string }) {
  const [failed, setFailed] = useState(noPicture.has(name.toLowerCase()));
  const base = serverUrlNow();
  if (failed || !base) return <NameAvatar name={name} size={size} />;
  return (
    <img
      src={`${base}/api/chesscom/avatar/${encodeURIComponent(name)}`}
      alt={name}
      title={name}
      loading="lazy"
      className={`${size} shrink-0 rounded-full object-cover bg-zinc-800`}
      onError={() => {
        noPicture.add(name.toLowerCase());
        setFailed(true);
      }}
    />
  );
}

/** Avatar from a name alone: the bot icon, or the initial on a colour of its own */
export function NameAvatar({ name, bot = false, size = "w-7 h-7 text-xs" }: { name: string; bot?: boolean; size?: string }) {
  if (bot) {
    return (
      <span className={`${size} shrink-0 rounded-full bg-amber-500/20 text-amber-300 grid place-items-center`}>
        <Bot className="w-[60%] h-[60%]" />
      </span>
    );
  }
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360;
  return (
    <span className={`${size} shrink-0 rounded-full grid place-items-center font-bold text-white uppercase`} style={{ background: `hsl(${h} 45% 38%)` }} title={name}>
      {name.replace(/[^\p{L}\p{N}]/gu, "").charAt(0) || "?"}
    </span>
  );
}
const myAccuracy = (g: SavedGameRecord) => (g.accuracy && g.playerColor ? g.accuracy[g.playerColor] : null);

export function GameCard({
  game,
  theme,
  fen,
  onReview,
  onResume,
  onDelete,
  level,
  usualElo,
}: {
  level?: number | null;
  usualElo?: number | null;
  game: SavedGameRecord;
  theme: BoardTheme;
  fen: string;
  onReview: (g: SavedGameRecord) => void;
  onResume?: (g: SavedGameRecord) => void;
  onDelete?: (g: SavedGameRecord) => void;
}) {
  const result = game.playerResult ? RESULT[game.playerResult] : null;
  const canResume = onResume && game.inProgress && game.mode === "bot" && game.bot;
  const Icon = MODE_ICON[game.mode];
  const acc = myAccuracy(game);
  const menu = menuProps(() => [
    { label: "Voir le résumé", icon: EyeIcon, onClick: () => onReview(game), hidden: !!game.inProgress },
    { label: "Reprendre la partie", icon: PlayIcon, onClick: () => onResume?.(game), hidden: !canResume },
    { label: "Copier le PGN", icon: CopyIcon, onClick: () => void copyTextUniversal(game.pgn) },
    {
      label: "Supprimer",
      icon: TrashIcon,
      danger: true,
      hidden: !onDelete,
      onClick: () => onDelete?.(game),
    },
  ]);
  const label = result?.label ?? (game.inProgress ? "En cours" : game.resultLabel);
  return (
    <article {...menu} className="group rounded-2xl border border-white/10 bg-zinc-900/80 hover:border-white/25 transition-colors overflow-hidden flex flex-col">
      <button type="button" title={canResume ? "Reprendre la partie" : "Voir le résumé de la partie"} onClick={() => (canResume ? onResume(game) : onReview(game))} className="flex-1 flex flex-col text-left focus-visible:-outline-offset-2">
        <span className="block w-full [&_.mini-board]:rounded-none">
          <MiniBoard fen={fen} theme={theme} flipped={game.playerColor === "black"} />
        </span>
        <span className={`block w-full h-1 ${result?.bar ?? "bg-amber-500"}`} />
        <span className="w-full p-3 pb-1 flex flex-col gap-1.5">
          <span className="flex flex-wrap items-baseline justify-between gap-x-2 text-sm">
            <b className={result?.text ?? "text-amber-300"}>{label}</b>
            {level ? (
              <span
                title={usualElo ? `Niveau joué estimé, ton Elo habituel : ${usualElo}` : "Niveau joué estimé"}
                className={`tabular-nums font-semibold ${usualElo && level - usualElo >= 150 ? "text-emerald-300" : usualElo && usualElo - level >= 150 ? "text-red-300" : "text-zinc-200"}`}
              >
                ≈ {level.toLocaleString("fr-FR")}
                {usualElo ? ` (${level - usualElo >= 0 ? "+" : "−"}${Math.abs(level - usualElo)})` : ""}
              </span>
            ) : acc !== null ? (
              <span className="tabular-nums text-zinc-200" title="Ta précision">
                {String(acc).replace(".", ",")} %
              </span>
            ) : null}
          </span>
          <span className="flex items-center gap-2 min-w-0 text-sm font-semibold text-white">
            <OpponentAvatar game={game} />
            <span className="truncate">{opponentOf(game)}</span>
            {game.playerColor && (
              <span className="ml-auto flex" title={game.playerColor === "white" ? "Tu avais les blancs" : "Tu avais les noirs"}>
                <SideDot side={game.playerColor} />
              </span>
            )}
          </span>
          <span className="block text-sm text-zinc-400 truncate">{game.openingName ?? "Ouverture inconnue"}</span>
        </span>
      </button>
      <div className="flex items-center gap-1.5 pl-3 pr-1.5 pb-1.5 min-h-10 text-xs text-zinc-400">
        <Icon className="w-3.5 h-3.5 shrink-0" aria-label={MODE_LABEL[game.mode]} />
        <span className="truncate" title={game.playedAt}>
          {playedWhen(game, true)}
        </span>
        {game.rated === false && <span className="shrink-0 text-zinc-300">Amicale</span>}
        {onDelete && (
          <button type="button" title="Supprimer" aria-label="Supprimer cette partie" onClick={() => onDelete(game)} className="ml-auto shrink-0 w-9 h-9 grid place-items-center rounded-lg hover:bg-zinc-800 hover:text-red-300">
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </article>
  );
}

/** The list as it was left: a summary's "Retour" comes back to the same games */
interface ListState {
  view: "games" | "openings";
  mode: GameMode | "all";
  outcome: "all" | "win" | "loss" | "draw" | "playing";
  rated: "all" | "rated" | "casual";
  cadence: string;
  query: string;
  opening: { name: string; side: "white" | "black" } | null;
  limit: number;
}
const START: ListState = { view: "games", mode: "all", outcome: "all", rated: "all", cadence: "all", query: "", opening: null, limit: 24 };
let left = START;
/** The next visit opens on the results by opening */
export const showOpenings = () => {
  left = { ...START, view: "openings" };
};

export function GamesScreen({
  games,
  onReview,
  onResume,
  onDelete,
  onImport,
  onPlay,
  onCourse,
  boardTheme,
  finalFen,
  usualElo,
  hideBots = false,
  onHideBots,
}: {
  /** Leave out the games against bots (kept in the settings) */
  hideBots?: boolean;
  onHideBots?: (v: boolean) => void;
  usualElo?: number | null;
  games: SavedGameRecord[];
  onReview: (g: SavedGameRecord) => void;
  onResume: (g: SavedGameRecord) => void;
  onDelete: (g: SavedGameRecord) => void;
  /** Opens a .pgn file */
  onImport: () => void;
  onPlay: () => void;
  onCourse: (course: string) => void;
  boardTheme: BoardTheme;
  finalFen: (g: SavedGameRecord) => string;
}) {
  const [state, setState] = useState<ListState>(left);
  const set = (patch: Partial<ListState>) => setState((s) => (left = { ...s, limit: START.limit, ...patch }));
  const { view, mode, outcome, rated, cadence, query, opening, limit } = state;
  // Level played in each game already analysed on this device
  const levels = useMemo(() => {
    const reviews = cachedReviews(games.map((g) => g.pgn));
    const out = new Map<string, number>();
    for (const g of games) {
      const r = reviews.get(g.pgn);
      const l = r && g.playerColor ? playedLevel(r.plies, g.playerColor) : null;
      if (l) out.set(g.id, l.mid);
    }
    return out;
  }, [games]);
  /** Every filter but the result: the results bar counts these, and filters them */
  const base = useMemo(() => {
    const q = plain(query.trim());
    return games.filter(
      (g) =>
        (mode === "all" ? !(hideBots && g.mode === "bot") : g.mode === mode) &&
        (mode !== "chesscom" || rated === "all" || g.rated === (rated === "rated")) &&
        (mode !== "chesscom" || cadence === "all" || g.resultLabel === cadence) &&
        (!opening || (g.playerColor === opening.side && !!g.openingName && openingFamily(g.openingName) === opening.name)) &&
        (!q || plain(`${g.whiteName} ${g.blackName} ${g.openingName ?? ""}`).includes(q)),
    );
  }, [games, mode, hideBots, rated, cadence, opening, query]);
  const shown = outcome === "all" ? base : base.filter((g) => (outcome === "playing" ? g.inProgress : g.playerResult === outcome));
  const stats = useMemo(() => {
    const count = (r: string) => base.filter((g) => g.playerResult === r).length;
    const accs = base.map(myAccuracy).filter((a): a is number => a !== null);
    const [w, d, l] = [count("win"), count("draw"), count("loss")];
    const total = w + d + l;
    return {
      w,
      d,
      l,
      total,
      playing: base.filter((g) => g.inProgress).length,
      score: total ? Math.round(((w + d / 2) / total) * 100) : 0,
      accuracy: accs.length ? Math.round((accs.reduce((a, b) => a + b, 0) / accs.length) * 10) / 10 : null,
    };
  }, [base]);
  const sources = (["bot", "multiplayer", "chesscom", "imported"] as const).filter((m) => m === mode || games.some((g) => g.mode === m));
  const filtered = mode !== "all" || outcome !== "all" || query.trim() !== "" || !!opening;
  const chip = (active: boolean) =>
    `shrink-0 whitespace-nowrap px-3.5 h-10 rounded-xl text-sm font-semibold transition-colors ${active ? "bg-amber-500 text-white" : "bg-zinc-900 text-zinc-200 hover:bg-zinc-800"}`;
  const row = "flex gap-1.5 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap [scrollbar-width:none]";

  if (games.length === 0)
    return (
      <div className="max-w-6xl w-full mx-auto px-4 lg:px-6 py-6">
        <h1 className="sr-only sm:not-sr-only font-display text-3xl lg:text-4xl text-white">Mes parties</h1>
        <div className="sm:mt-6 rounded-3xl border border-dashed border-white/15 px-5 py-12 flex flex-col items-center gap-4 text-center">
          <span className="w-36">
            <MiniBoard fen={INITIAL_FEN} theme={boardTheme} />
          </span>
          <p className="max-w-md text-zinc-300">Chaque partie jouée arrive ici toute seule, avec son résumé et tes erreurs à rejouer.</p>
          <div className="flex flex-wrap justify-center gap-2">
            <Btn kind="primary" onClick={onPlay}>
              <Play className="w-4 h-4" /> Jouer une partie
            </Btn>
            <Btn onClick={onImport}>
              <FileUp className="w-4 h-4" /> Ouvrir un .pgn
            </Btn>
          </div>
        </div>
      </div>
    );

  return (
    <div className="max-w-6xl w-full mx-auto px-4 lg:px-6 py-5 lg:py-8 space-y-5">
      <h1 className="sr-only sm:not-sr-only font-display text-3xl lg:text-4xl text-white">Mes parties</h1>
      <div className="!mt-0 sm:!mt-5 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex rounded-xl bg-zinc-900 p-1" role="group" aria-label="Affichage">
          {(
            [
              ["games", "Parties"],
              ["openings", "Ouvertures"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              onClick={() => set({ view: id })}
              className={`flex-1 h-9 px-4 rounded-lg text-sm font-semibold transition-colors ${view === id ? "bg-zinc-100 text-zinc-950" : "text-zinc-300 hover:text-white"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="relative sm:ml-auto sm:w-72">
          <span className="sr-only">Chercher un adversaire ou une ouverture</span>
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
          <input
            type="search"
            className="w-full h-11 rounded-xl bg-zinc-900 border border-white/15 pl-10 pr-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-500"
            placeholder="Adversaire ou ouverture"
            value={query}
            onChange={(e) => set({ query: e.target.value })}
          />
        </label>
        <Btn className="hidden sm:flex h-11" onClick={onImport}>
          <FileUp className="w-4 h-4" /> Ouvrir un .pgn
        </Btn>
      </div>

      <div className={row} role="group" aria-label="Origine des parties">
        <button type="button" aria-pressed={mode === "all"} onClick={() => set({ mode: "all" })} className={chip(mode === "all")}>
          Toutes
        </button>
        {sources.map((m) => (
          <button key={m} type="button" aria-pressed={mode === m} onClick={() => set({ mode: m })} className={chip(mode === m)}>
            {MODE_LABEL[m]}
          </button>
        ))}
        {onHideBots && mode === "all" && sources.includes("bot") && sources.length > 1 && (
          <label className="shrink-0 whitespace-nowrap flex items-center gap-2.5 pl-3 h-10 text-sm text-zinc-300 cursor-pointer">
            <input type="checkbox" role="switch" className="switch" checked={hideBots} onChange={(e) => onHideBots(e.target.checked)} />
            Sans les bots
          </label>
        )}
      </div>
      {mode === "chesscom" && (
        <div className={`${row} !mt-2`} role="group" aria-label="Filtres Chess.com">
          <select aria-label="Classées ou amicales" className={SELECT} value={rated} onChange={(e) => set({ rated: e.target.value as ListState["rated"] })}>
            <option value="all">Classées et amicales</option>
            <option value="rated">Classées</option>
            <option value="casual">Amicales</option>
          </select>
          <select aria-label="Cadence" className={SELECT} value={cadence} onChange={(e) => set({ cadence: e.target.value })}>
            <option value="all">Toutes cadences</option>
            {CADENCES.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </div>
      )}

      {view === "openings" ? (
        <OpeningTable games={base} onGames={(name, side) => set({ view: "games", opening: { name, side }, outcome: "all" })} onCourse={onCourse} />
      ) : (
        <>
          {opening && (
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-zinc-200">
              <span className="flex items-center gap-2 font-semibold text-white">
                <SideDot side={opening.side} /> {opening.name}
              </span>
              <button type="button" onClick={() => set({ opening: null })} className="inline-flex items-center gap-1 text-sm text-zinc-300 hover:text-white underline underline-offset-4">
                Toutes les ouvertures
              </button>
            </p>
          )}

          {/* The results: a summary, and the filter by result */}
          {stats.total + stats.playing > 0 && (
            <div className="space-y-2.5">
              {stats.total > 0 && <ResultBar c={{ games: stats.total, wins: stats.w, draws: stats.d, losses: stats.l }} className="h-2.5" />}
              <div className="flex flex-wrap items-center gap-x-1 gap-y-2" role="group" aria-label="Résultat">
                {(
                  [
                    ["win", stats.w, "victoire", "bg-emerald-500"],
                    ["draw", stats.d, "nulle", "bg-zinc-400"],
                    ["loss", stats.l, "défaite", "bg-loss-500"],
                    ["playing", stats.playing, "en cours", "bg-amber-500"],
                  ] as const
                ).map(([id, n, word, dot]) =>
                  n || outcome === id ? (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={outcome === id}
                      title={outcome === id ? "Voir tous les résultats" : "Ne voir que ces parties"}
                      onClick={() => set({ outcome: outcome === id ? "all" : id })}
                      className={`inline-flex items-center gap-2 h-9 px-3 rounded-lg text-sm transition-colors ${outcome === id ? "bg-zinc-100 text-zinc-950 font-semibold" : "text-zinc-200 hover:bg-zinc-800"}`}
                    >
                      <span className={`w-2.5 h-2.5 rounded-full ${dot}`} />
                      <span className="tabular-nums">{id === "playing" ? `${n} ${word}` : plural(n, word)}</span>
                      {outcome === id && <X className="w-3.5 h-3.5" />}
                    </button>
                  ) : null,
                )}
                {stats.total > 0 && (
                  <p className="w-full sm:w-auto sm:ml-auto px-3 sm:px-0 text-sm text-zinc-400">
                    <b className="text-white tabular-nums">{stats.score} %</b> des points
                    {stats.accuracy !== null && (
                      <>
                        , précision moyenne <b className="text-white tabular-nums">{String(stats.accuracy).replace(".", ",")} %</b>
                      </>
                    )}
                  </p>
                )}
              </div>
            </div>
          )}

          {shown.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 px-5 py-10 text-center space-y-3">
              <p className="text-zinc-300">Aucune partie ne correspond.</p>
              {(filtered || hideBots) && (
                <button
                  type="button"
                  onClick={() => {
                    set({ ...START });
                    if (hideBots) onHideBots?.(false);
                  }}
                  className="text-sm text-zinc-200 hover:text-white underline underline-offset-4"
                >
                  Voir toutes les parties
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4">
                {shown.slice(0, limit).map((g) => (
                  <GameCard key={g.id} level={levels.get(g.id)} usualElo={usualElo} game={g} theme={boardTheme} fen={finalFen(g)} onReview={onReview} onResume={onResume} onDelete={onDelete} />
                ))}
              </div>
              {shown.length > limit && (
                <Btn className="w-full" onClick={() => set({ limit: limit + 24 })}>
                  Afficher plus ({shown.length - limit} restantes)
                </Btn>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

const SELECT = "h-10 rounded-xl bg-zinc-900 border border-white/15 pl-3 pr-8 text-sm text-zinc-100 focus:outline-none focus:border-amber-500";
