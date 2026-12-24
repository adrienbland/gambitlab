import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { Bot, BookOpen, Check, FileUp, Globe, Lock, Pencil, Target, Trophy, Users } from "lucide-react";
import type { PlayerProfile, ProfileInsights, PuzzleStats, ResultCount, StorySummary } from "@gambitlab/protocol";
import { rarityOf, TitleAura, TitleButton, TitleTag } from "./titles/Titles";
import { TitleStage } from "./titles/MythicFx";
import { fxOf, fxVars } from "./titles/fx";
import { StorySummaryCard, TrainingCard } from "./titles/TrainingCard";
import type { SavedGameRecord } from "../bridge/storage";
import type { BoardTheme } from "./Board2D";
import { GameCard } from "./GamesScreen";
import { ResultBar } from "./OpeningTable";
import { plural } from "./lessons/parts";
import { Avatar, Card } from "./ui";

const MODES: Array<{ id: string; label: string; icon: typeof Bot }> = [
  { id: "multiplayer", label: "En ligne", icon: Users },
  { id: "bot", label: "Contre les bots", icon: Bot },
  { id: "chesscom", label: "Chess.com", icon: Globe },
  { id: "imported", label: "Importées", icon: FileUp },
];
const STREAK = { win: "victoire", loss: "défaite", draw: "nulle" } as const;

const score = (c: ResultCount) => (c.games ? Math.round(((c.wins + c.draws / 2) / c.games) * 100) : 0);
const monthYear = (ts: number) => new Date(ts).toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
const dayMonth = (ts: number) => new Date(ts).toLocaleDateString("fr-FR", { day: "numeric", month: "long" });

function Tile({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div className="rounded-2xl bg-zinc-950/80 border border-white/5 px-3 py-3 text-center">
      <div className="text-2xl font-black text-white">{value}</div>
      <div className="text-xs text-zinc-400">{label}</div>
      {hint && <div className="text-[11px] text-zinc-500 mt-0.5">{hint}</div>}
    </div>
  );
}

/** One figure on a card that already has its frame */
function Figure({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div className="flex flex-col">
      <dt className="order-2 text-sm text-zinc-300">{label}</dt>
      <dd className="order-1 text-2xl font-black text-white tabular-nums">{value}</dd>
      {hint && <dd className="order-3 text-xs text-zinc-400">{hint}</dd>}
    </div>
  );
}

/**
 * A player's full page: who they are, their figures, the openings they play and their last games.
 * A game opens on its summary, like in Mes parties; "Retour" comes back here.
 */
export function PlayerPage({
  name,
  tag,
  profile,
  insights,
  puzzles,
  story,
  onTitles,
  serverUrl,
  games,
  gamesNote,
  own = false,
  editing = false,
  onEdit,
  editor,
  onOpenGame,
  onBack,
  boardTheme,
  finalFen,
  onOpenings,
}: {
  name: string;
  /** The #number after the pseudo */
  tag?: string;
  profile: PlayerProfile;
  insights?: ProfileInsights | null;
  /** Puzzle figures, when the player has played some */
  puzzles?: PuzzleStats | null;
  /** A friend's story and lessons progress (own page: read on this device) */
  story?: StorySummary | null;
  /** Own page: opens the title collection */
  onTitles?: () => void;
  serverUrl?: string;
  /** Last games; none: gamesNote says why */
  games?: SavedGameRecord[];
  gamesNote?: string;
  own?: boolean;
  /** Own page: the profile settings, shown while editing */
  editing?: boolean;
  onEdit?: (editing: boolean) => void;
  editor?: ReactNode;
  onOpenGame: (g: SavedGameRecord) => void;
  onBack: () => void;
  boardTheme: BoardTheme;
  finalFen: (g: SavedGameRecord) => string;
  /** Own page: every opening, with its games and its course */
  onOpenings?: () => void;
}) {
  const s = profile.stats;
  const total: ResultCount = { games: s.games, wins: s.wins, draws: s.draws, losses: s.losses };
  const cc = profile.chesscom;
  const modes = MODES.filter((m) => insights?.modes[m.id]?.games);
  // Mythic: the card tilts a little toward the pointer and catches the light, like a holographic card
  const fx = fxOf(profile.title);
  const mythic = fx?.mythic ? fx : null;
  const tiltRef = useRef<HTMLDivElement>(null);
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = tiltRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${((x - 0.5) * 3).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${((0.5 - y) * 5).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--go", "1");
  };
  const untilt = () => {
    const el = tiltRef.current;
    if (!el) return;
    for (const k of ["--ry", "--rx"]) el.style.setProperty(k, "0deg");
    el.style.setProperty("--go", "0");
  };

  return (
    <div className="max-w-6xl w-full mx-auto px-4 lg:px-6 py-6 space-y-6">
      {/* Who they are. The stage clips its own effects: the card does not, so the aura can spill over its edge */}
      <div
        ref={tiltRef}
        className={mythic ? "mh-tilt" : undefined}
        style={mythic ? (fxVars(mythic) as CSSProperties) : undefined}
        onPointerMove={mythic ? tilt : undefined}
        onPointerLeave={mythic ? untilt : undefined}
      >
      <Card
        className={`!p-6 relative ${rarityOf(profile.title) === "mythique" ? "mfx-shake border-red-500/40" : ""}`}
      >
        <TitleStage key={profile.title ?? ""} id={profile.title} ax={7} ay={45} />
        {mythic && <div className="mh-glare" aria-hidden="true" />}
        <div className="relative z-10 flex flex-col sm:flex-row gap-5 sm:items-center">
        <TitleAura id={profile.title}>
          <Avatar avatar={profile.avatar} color={profile.color} photo={profile.photo} size="w-24 h-24 text-3xl" />
        </TitleAura>
        <div className="min-w-0 flex-1 space-y-2">
          <h1 className="font-display text-4xl text-white break-words">
            {mythic ? <span className="mh-name">{name}</span> : name}
            {tag && <span className="font-sans text-2xl font-normal text-zinc-500">#{tag}</span>}
            {own && <span className="ml-3 align-middle text-sm font-sans font-semibold text-amber-300">C'est toi</span>}
          </h1>
          {own && onTitles ? <TitleButton id={profile.title} onOpen={onTitles} /> : profile.title && <TitleTag id={profile.title} className="text-base" />}
          {profile.bio && <p className="text-zinc-300">{profile.bio}</p>}
          <div className="flex flex-wrap gap-2 text-xs">
            {profile.favoriteOpening && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-800 text-zinc-200">
                <BookOpen className="w-3.5 h-3.5 text-amber-400" /> Ouverture préférée : {profile.favoriteOpening}
              </span>
            )}
            {insights?.firstAt && <span className="px-2.5 py-1 rounded-lg bg-zinc-800 text-zinc-300">Joue depuis {monthYear(insights.firstAt)}</span>}
            {insights?.lastAt && <span className="px-2.5 py-1 rounded-lg bg-zinc-800 text-zinc-300">Dernière partie le {dayMonth(insights.lastAt)}</span>}
          </div>
        </div>
        {own && onEdit && (
          <button
            type="button"
            onClick={() => onEdit(!editing)}
            className={`shrink-0 self-start flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition ${
              editing ? "bg-amber-500 hover:bg-amber-600 text-white" : "bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-700"
            }`}
          >
            {editing ? <Check className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
            {editing ? "Terminé" : "Modifier ma page"}
          </button>
        )}
        {cc && (
          <div className="shrink-0 rounded-2xl bg-zinc-950/80 border border-white/5 p-3 space-y-2 min-w-[14rem]">
            <p className="flex items-center gap-1.5 text-xs text-zinc-400">
              <Globe className="w-3.5 h-3.5" /> Chess.com · <strong className="text-zinc-200 truncate">{cc.username}</strong>
            </p>
            <div className="grid grid-cols-3 gap-1.5 text-center">
              {(
                [
                  ["Bullet", cc.bullet],
                  ["Blitz", cc.blitz],
                  ["Rapide", cc.rapid],
                ] as const
              ).map(([label, v]) => (
                <div key={label} className="rounded-lg bg-zinc-900 py-1.5">
                  <div className="text-sm font-bold text-white">{v ?? "–"}</div>
                  <div className="text-[10px] text-zinc-500">{label}</div>
                </div>
              ))}
            </div>
          </div>
        )}
        </div>
      </Card>
      </div>

      {own && editing && editor && <section aria-label="Modifier ma page">{editor}</section>}

      {/* Figures */}
      <section className="space-y-3">
        <h2 className="font-display text-xl text-white">Sur GambitLab</h2>
        {s.games === 0 ? (
          <p className="text-sm text-zinc-400">Aucune partie terminée pour l'instant.</p>
        ) : (
          <Card className="!p-4 sm:!p-5 space-y-5">
            <div className="space-y-2.5">
              <ResultBar c={total} className="h-3" />
              <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-zinc-300">
                <span className="text-white font-semibold">{plural(s.games, "partie")}</span>
                {(
                  [
                    [s.wins, "victoire", "bg-emerald-500"],
                    [s.draws, "nulle", "bg-zinc-400"],
                    [s.losses, "défaite", "bg-loss-500"],
                  ] as const
                ).map(([n, word, dot]) => (
                  <span key={word} className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${dot}`} /> {plural(n, word)}
                  </span>
                ))}
              </p>
            </div>
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-5">
              <Figure label="des points" value={`${score(total)} %`} />
              <Figure
                label="précision moyenne"
                value={insights?.accuracy != null ? `${String(insights.accuracy).replace(".", ",")} %` : "—"}
                hint={insights?.analysed ? `sur ${plural(insights.analysed, "partie analysée", "parties analysées")}` : "aucune partie analysée"}
              />
              <Figure
                label="série en cours"
                value={insights?.streak ? insights.streak.count : "—"}
                hint={insights?.streak ? `${STREAK[insights.streak.result]}${insights.streak.count > 1 ? "s" : ""} d'affilée` : undefined}
              />
              <Figure label="meilleure série" value={insights?.bestWinStreak ?? "—"} hint="victoires d'affilée" />
            </dl>
          </Card>
        )}
      </section>

      {own ? <TrainingCard serverUrl={serverUrl} signedIn={!!puzzles || !!onTitles} /> : story && <StorySummaryCard summary={story} puzzles={puzzles} />}

      {puzzles && (
        <section className="space-y-3">
          <h2 className="font-display text-xl text-white">Problèmes</h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <Tile label="classement" value={puzzles.rating} hint={puzzles.games < 20 ? "provisoire" : undefined} />
            <Tile label="résolus" value={puzzles.solved} />
            <Tile label="jours d'affilée" value={puzzles.dailyStreak} hint={`record : ${puzzles.dailyBest}`} />
            <Tile label="contre la montre" value={puzzles.stormBest} hint="record" />
            <Tile label="survie" value={puzzles.survivalBest} hint="record" />
          </div>
        </section>
      )}

      {(modes.length > 0 || (insights?.openings.length ?? 0) > 0) && (
        <div className="grid lg:grid-cols-2 gap-5 items-start">
          {modes.length > 0 && (
            <Card className="space-y-3">
              <h2 className="flex items-center gap-2 font-bold text-white">
                <Trophy className="w-4 h-4 text-amber-400" /> Par type de partie
              </h2>
              {modes.map(({ id, label, icon: Icon }) => {
                const c = insights!.modes[id]!;
                return (
                  <div key={id} className="space-y-1.5">
                    <div className="flex items-center gap-2 text-sm">
                      <Icon className="w-4 h-4 text-zinc-400" />
                      <span className="text-zinc-200">{label}</span>
                      <span className="ml-auto text-xs text-zinc-400">
                        {c.games} partie{c.games > 1 ? "s" : ""} · {c.wins} V · {c.draws} N · {c.losses} D · <strong className="text-zinc-200">{score(c)} %</strong>
                      </span>
                    </div>
                    <ResultBar c={c} />
                  </div>
                );
              })}
            </Card>
          )}
          {(insights?.openings.length ?? 0) > 0 && (
            <Card className="space-y-3">
              <h2 className="flex items-center gap-2 font-bold text-white">
                <Target className="w-4 h-4 text-amber-400" /> Ouvertures les plus jouées
                {onOpenings && (
                  <button type="button" onClick={onOpenings} className="ml-auto shrink-0 text-sm font-normal text-zinc-300 hover:text-white underline underline-offset-4">
                    Voir toutes
                  </button>
                )}
              </h2>
              {insights!.openings.map((o) => (
                <div key={o.name} className="space-y-1.5">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-zinc-200 truncate">{o.name}</span>
                    <span className="ml-auto shrink-0 text-xs text-zinc-400">
                      {o.games} partie{o.games > 1 ? "s" : ""} · <strong className="text-zinc-200">{score(o)} %</strong>
                    </span>
                  </div>
                  <ResultBar c={o} />
                </div>
              ))}
            </Card>
          )}
        </div>
      )}

      {/* Last games */}
      <section className="space-y-3">
        <h2 className="font-display text-xl text-white">Dernières parties</h2>
        {games && games.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {games.map((g) => (
                <GameCard key={g.id} game={g} theme={boardTheme} fen={finalFen(g)} onReview={onOpenGame} />
              ))}
            </div>
          </>
        ) : (
          <Card className="flex items-center gap-3 text-sm text-zinc-400">
            <Lock className="w-4 h-4 shrink-0" /> {gamesNote ?? "Aucune partie terminée pour l'instant."}
          </Card>
        )}
      </section>
    </div>
  );
}
