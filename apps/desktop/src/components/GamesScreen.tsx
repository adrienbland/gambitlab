import { useMemo, useState } from "react";
import { menuProps } from "./ContextMenu";
import { copyTextUniversal } from "../bridge/clipboard";
import { Copy as CopyIcon, Eye as EyeIcon, Play as PlayIcon, Trash2 as TrashIcon } from "lucide-react";
import type { BotPlaystyle } from "@gambitlab/protocol";
import { BotPortrait } from "./bots/BotPortrait";
import { PERSONAS } from "./bots/personas";
const BOT_NAMES = Object.fromEntries(Object.values(PERSONAS).map((p) => [p.name, true]));
import { serverUrlNow } from "../bridge/serverUrl";
import { Bot, FileUp, Globe, Play, Search, Trash2, Users } from "lucide-react";
import type { GameMode, SavedGameRecord } from "../bridge/storage";
import type { BoardTheme } from "./Board2D";
import { MiniBoard } from "./MiniBoard";
import { playedLevel } from "./GameSummary";
import { cachedReviews } from "../bridge/reviewCache";
import { Avatar, Btn, Card, SideDot } from "./ui";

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
  win: { label: "Victoire", cls: "bg-emerald-500/15 text-emerald-300" },
  loss: { label: "Défaite", cls: "bg-loss-500/15 text-loss-300" },
  draw: { label: "Nulle", cls: "bg-zinc-700/50 text-zinc-200" },
} as const;

export function GameRow({
  game,
  onReview,
  onResume,
  onDelete,
}: {
  game: SavedGameRecord;
  onReview: (g: SavedGameRecord) => void;
  onResume: (g: SavedGameRecord) => void;
  onDelete?: (g: SavedGameRecord) => void;
}) {
  const result = game.playerResult ? RESULT[game.playerResult] : null;
  const canResume = game.inProgress && game.mode === "bot" && game.bot;
  return (
    // On phones the buttons go under the text, so the names keep the full width
    <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 p-3 rounded-xl bg-zinc-950/80 border border-zinc-800 hover:border-zinc-600 transition">
      <div className="min-w-0 space-y-1 basis-full sm:basis-auto">
        <div className="flex items-center gap-2 text-sm font-semibold text-zinc-100 min-w-0">
          <OpponentAvatar game={game} size="w-6 h-6 text-[11px]" />
          <SideDot side="white" /> <span className="truncate">{game.whiteName}</span>
          <span className="text-zinc-500 font-normal">contre</span>
          <SideDot side="black" /> <span className="truncate">{game.blackName}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
          <span className="px-1.5 py-0.5 rounded bg-zinc-800">{MODE_LABEL[game.mode]}</span>
          {result && <span className={`px-1.5 py-0.5 rounded ${result.cls}`}>{result.label}</span>}
          <span>{game.resultLabel}</span>
          {game.openingName && <span className="truncate">{game.openingName}</span>}
          {game.accuracy && (
            <span>
              Précision {game.accuracy.white}% / {game.accuracy.black}%
            </span>
          )}
          <span className="text-zinc-500">{game.playedAt}</span>
        </div>
      </div>
      <div className="flex gap-2 shrink-0 ml-auto">
        {canResume ? (
          <Btn kind="primary" onClick={() => onResume(game)}>
            <Play className="w-4 h-4" /> Reprendre
          </Btn>
        ) : (
          <Btn onClick={() => onReview(game)}>
            <Search className="w-4 h-4" /> Résumé
          </Btn>
        )}
        {onDelete && (
          <Btn kind="ghost" title="Supprimer cette partie" onClick={() => onDelete(game)}>
            <Trash2 className="w-4 h-4" />
          </Btn>
        )}
      </div>
    </div>
  );
}

const MODE_ICON: Record<GameMode, typeof Bot> = { bot: Bot, multiplayer: Users, chesscom: Globe, imported: FileUp };
const PERIODS = ["Aujourd'hui", "Hier", "Cette semaine", "Ce mois-ci", "Plus ancien"] as const;

/** "Aujourd'hui", "Hier"... from the game's timestamp */
function periodOf(ts: number | undefined, now = new Date()): (typeof PERIODS)[number] {
  if (!ts) return "Plus ancien";
  const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diff = Math.round((day(now) - day(new Date(ts))) / 86_400_000);
  if (diff <= 0) return "Aujourd'hui";
  if (diff === 1) return "Hier";
  if (diff < 7) return "Cette semaine";
  if (diff < 31) return "Ce mois-ci";
  return "Plus ancien";
}

/** Opponent's side of the record: the name that is not the player's */
export const opponentOf = (g: SavedGameRecord) => (g.playerColor === "black" ? g.whiteName : g.blackName);

/** Round avatar of the opponent: the bot icon, or their initial on a colour of their own */
export function OpponentAvatar({ game, size = "w-7 h-7 text-xs" }: { game: SavedGameRecord; size?: string }) {
  const name = opponentOf(game) || "?";
  if (game.opponentAvatar) return <Avatar avatar={game.opponentAvatar.avatar} color={game.opponentAvatar.color} photo={game.opponentAvatar.photo} size={size} />;
  // A bot game: its resident's portrait (story bosses keep their name avatar)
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
      onClick: () => window.confirm("Supprimer cette partie ?") && onDelete?.(game),
    },
  ]);
  return (
    <article
      {...menu}
      className={`group rounded-2xl border-2 bg-zinc-900/70 hover:brightness-110 transition overflow-hidden flex flex-col ${
        game.playerResult === "win"
          ? "border-emerald-500/70"
          : game.playerResult === "loss"
            ? "border-loss-500/70"
            : game.playerResult === "draw"
              ? "border-zinc-400/60"
              : "border-amber-500/50"
      }`}
    >
      <button type="button" title="Voir le résumé de la partie" onClick={() => (canResume ? onResume(game) : onReview(game))} className="relative block text-left">
        <MiniBoard fen={fen} theme={theme} flipped={game.playerColor === "black"} />
        <span className={`absolute top-2 left-2 z-10 px-2 py-0.5 rounded-md text-xs font-bold backdrop-blur ${result ? result.cls : "bg-amber-500/20 text-amber-200"} bg-zinc-950/70`}>
          {result ? result.label : game.inProgress ? "En cours" : game.resultLabel}
        </span>
        {level ? (
          <span
            title={usualElo ? `Niveau joué estimé, ton Elo habituel : ${usualElo}` : "Niveau joué estimé"}
            className={`absolute top-2 right-2 z-10 px-2 py-0.5 rounded-md text-xs font-semibold bg-zinc-950/80 ${
              usualElo && level - usualElo >= 150 ? "text-emerald-300" : usualElo && usualElo - level >= 150 ? "text-red-300" : "text-white"
            }`}
          >
            ≈ {level.toLocaleString("fr-FR")}
            {usualElo ? ` (${level - usualElo >= 0 ? "+" : "−"}${Math.abs(level - usualElo)})` : ""}
          </span>
        ) : acc !== null ? (
          <span className="absolute top-2 right-2 z-10 px-2 py-0.5 rounded-md text-xs font-semibold bg-zinc-950/80 text-white">
            {String(acc).replace(".", ",")} %
          </span>
        ) : null}
      </button>
      <div className="p-3 space-y-1.5 flex-1 flex flex-col">
        <p className="flex items-center gap-2 min-w-0 text-sm font-semibold text-white">
          <OpponentAvatar game={game} />
          {game.playerColor && <SideDot side={game.playerColor} />}
          <span className="text-zinc-400 font-normal shrink-0">contre</span>
          <span className="truncate">{opponentOf(game)}</span>
        </p>
        <p className="text-xs text-zinc-400 truncate">{game.openingName ?? "Ouverture inconnue"}</p>
        <div className="mt-auto flex items-center gap-2 pt-1.5 text-xs text-zinc-500">
          <span className="inline-flex items-center gap-1">
            <Icon className="w-3.5 h-3.5" /> {MODE_LABEL[game.mode]}
          </span>
          {game.rated === false && <span className="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300">Amicale</span>}
          <span className="truncate">{game.playedAt}</span>
          <span className="ml-auto flex gap-1">
            {canResume && (
              <button type="button" title="Reprendre" onClick={() => onResume?.(game)} className="p-1.5 rounded-lg text-amber-400 hover:bg-zinc-800">
                <Play className="w-3.5 h-3.5" />
              </button>
            )}
            {onDelete && (
              <button type="button" title="Supprimer" onClick={() => onDelete(game)} className="p-1.5 rounded-lg hover:bg-zinc-800 hover:text-red-300">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </span>
        </div>
      </div>
    </article>
  );
}

export function GamesScreen({
  games,
  onReview,
  onResume,
  onDelete,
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
  boardTheme: BoardTheme;
  finalFen: (g: SavedGameRecord) => string;
}) {
  const [mode, setMode] = useState<GameMode | "all">("all");
  const [outcome, setOutcome] = useState<"all" | "win" | "loss" | "draw" | "playing">("all");
  const [rated, setRated] = useState<"all" | "rated" | "casual">("all");
  const [cadence, setCadence] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(24);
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
  const q = query.trim().toLowerCase();
  const shown = games.filter(
    (g) =>
      (mode === "all" ? !(hideBots && g.mode === "bot") : g.mode === mode) &&
      (outcome === "all" || (outcome === "playing" ? g.inProgress : g.playerResult === outcome)) &&
      (mode !== "chesscom" || rated === "all" || g.rated === (rated === "rated")) &&
      (mode !== "chesscom" || cadence === "all" || g.resultLabel === cadence) &&
      (!q || `${g.whiteName} ${g.blackName} ${g.openingName ?? ""}`.toLowerCase().includes(q)),
  );
  // Summary of what is shown: results and the player's average accuracy
  const stats = useMemo(() => {
    const done = shown.filter((g) => g.playerResult);
    const count = (r: string) => done.filter((g) => g.playerResult === r).length;
    const accs = shown.map(myAccuracy).filter((a): a is number => a !== null);
    const w = count("win");
    const d = count("draw");
    return {
      w,
      d,
      l: count("loss"),
      total: done.length,
      score: done.length ? Math.round(((w + d / 2) / done.length) * 100) : 0,
      accuracy: accs.length ? Math.round((accs.reduce((a, b) => a + b, 0) / accs.length) * 10) / 10 : null,
    };
  }, [shown]);
  const groups = PERIODS.map((p) => ({ p, list: shown.slice(0, limit).filter((g) => periodOf(g.timestamp) === p) })).filter((g) => g.list.length);
  const chip = (active: boolean) =>
    `px-3 py-1.5 rounded-lg text-sm transition ${active ? "bg-amber-500 text-white font-bold" : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"}`;

  return (
    <div className="max-w-6xl w-full mx-auto px-4 lg:px-6 py-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl text-white">Mes parties</h1>
          <p className="text-sm text-zinc-400">{shown.length} partie{shown.length > 1 ? "s" : ""} · clique une partie pour voir son résumé</p>
        </div>
        <label className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            className="rounded-xl bg-zinc-950 border border-zinc-800 pl-9 pr-3 py-2 text-sm w-64 max-w-full"
            placeholder="Adversaire ou ouverture"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      {stats.total > 0 && (
        <Card className="!p-4 grid sm:grid-cols-[1fr_auto_auto] gap-4 items-center">
          <div className="space-y-1.5">
            <div className="flex h-3 rounded-full overflow-hidden bg-zinc-800">
              <span className="bg-emerald-500" style={{ width: `${(stats.w / stats.total) * 100}%` }} />
              <span className="bg-zinc-400" style={{ width: `${(stats.d / stats.total) * 100}%` }} />
              <span className="bg-loss-500" style={{ width: `${(stats.l / stats.total) * 100}%` }} />
            </div>
            <p className="text-xs text-zinc-400">
              <span className="text-emerald-400 font-semibold">{stats.w} victoire{stats.w > 1 ? "s" : ""}</span> ·{" "}
              {stats.d} nulle{stats.d > 1 ? "s" : ""} · <span className="text-loss-400 font-semibold">{stats.l} défaite{stats.l > 1 ? "s" : ""}</span>
            </p>
          </div>
          <div className="text-center px-3">
            <p className="text-2xl font-black text-white">{stats.score} %</p>
            <p className="text-xs text-zinc-500">des points</p>
          </div>
          <div className="text-center px-3">
            <p className="text-2xl font-black text-white">{stats.accuracy === null ? "—" : `${String(stats.accuracy).replace(".", ",")} %`}</p>
            <p className="text-xs text-zinc-500">précision moyenne</p>
          </div>
        </Card>
      )}

      <div className="flex flex-wrap gap-2">
        {(["all", "bot", "multiplayer", "chesscom", "imported"] as const).map((m) => (
          <button key={m} type="button" onClick={() => setMode(m)} className={chip(mode === m)}>
            {m === "all" ? "Toutes" : MODE_LABEL[m]}
          </button>
        ))}
        {onHideBots && mode === "all" && (
          <button type="button" aria-pressed={hideBots} onClick={() => onHideBots(!hideBots)} className={chip(hideBots)}>
            Sans les bots
          </button>
        )}
        <span className="w-px bg-zinc-800 mx-1" />
        {(
          [
            ["all", "Tous résultats"],
            ["win", "Victoires"],
            ["draw", "Nulles"],
            ["loss", "Défaites"],
            ["playing", "En cours"],
          ] as const
        ).map(([id, label]) => (
          <button key={id} type="button" onClick={() => setOutcome(id)} className={chip(outcome === id)}>
            {label}
          </button>
        ))}
      </div>
      {mode === "chesscom" && (
        <div className="flex flex-wrap gap-2 -mt-3" aria-label="Filtres Chess.com">
          {(
            [
              ["all", "Classées et amicales"],
              ["rated", "Classées"],
              ["casual", "Amicales"],
            ] as const
          ).map(([id, label]) => (
            <button key={id} type="button" onClick={() => setRated(id)} className={chip(rated === id)}>
              {label}
            </button>
          ))}
          <span className="w-px bg-zinc-800 mx-1" />
          {[["all", "Toutes cadences"] as const, ...CADENCES].map(([id, label]) => (
            <button key={id} type="button" onClick={() => setCadence(id)} className={chip(cadence === id)}>
              {label}
            </button>
          ))}
        </div>
      )}

      {shown.length === 0 ? (
        <Card>
          <p className="text-sm text-zinc-400 text-center">Aucune partie ici. Chaque partie jouée est enregistrée automatiquement.</p>
        </Card>
      ) : (
        <>
          {groups.map(({ p, list }) => (
            <section key={p} className="space-y-3">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">{p}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {list.map((g) => (
                  <GameCard key={g.id} level={levels.get(g.id)} usualElo={usualElo} game={g} theme={boardTheme} fen={finalFen(g)} onReview={onReview} onResume={onResume} onDelete={onDelete} />
                ))}
              </div>
            </section>
          ))}
          {shown.length > limit && (
            <Btn className="w-full" onClick={() => setLimit((l) => l + 24)}>
              Afficher plus ({shown.length - limit} restantes)
            </Btn>
          )}
        </>
      )}
    </div>
  );
}
