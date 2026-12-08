import { useEffect, useState } from "react";
import { Loader2, Swords, Trophy, X } from "lucide-react";
import { RATING_LABEL, ratingCategory, type LeaderboardResponse, type PlayerRating, type RatingCategory } from "@gambitlab/protocol";
import { authed } from "../bridge/account";
import { Avatar, Btn, Card } from "./ui";
import { TitleAura, TitleTag } from "./titles/Titles";

/** The time controls of rated games: [minutes, increment] */
export const RATED_CLOCKS: Array<[number, number]> = [
  [1, 0],
  [3, 0],
  [3, 2],
  [5, 0],
  [10, 0],
  [15, 10],
];

export interface SeekState {
  category: RatingCategory;
  rating: number;
  waiting: number;
  since: number;
}

/**
 * Jouer › Partie classée: pick a time control, wait for an opponent of about the same level
 * (Glicko-2, one rating per category), and see the leaderboard.
 */
export function RatedCard({
  serverUrl,
  signedIn,
  seek,
  onSeek,
  onCancel,
  onNeedAccount,
}: {
  serverUrl: string;
  signedIn: boolean;
  seek: SeekState | null;
  onSeek: (minutes: number, increment: number) => void;
  onCancel: () => void;
  onNeedAccount: () => void;
}) {
  const [clock, setClock] = useState<[number, number]>([5, 0]);
  const [mine, setMine] = useState<PlayerRating[] | null>(null);
  const [board, setBoard] = useState<RatingCategory | null>(null);
  const [, tick] = useState(0);
  useEffect(() => {
    if (signedIn) void authed<PlayerRating[]>(serverUrl, "/api/me/ratings").then(setMine, () => {});
  }, [serverUrl, signedIn, seek === null]);
  useEffect(() => {
    if (!seek) return;
    const id = setInterval(() => tick((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, [seek]);
  const category = ratingCategory(clock[0] * 60, clock[1]);
  const r = mine?.find((x) => x.category === category);

  return (
    <Card className="space-y-4" tour="rated">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-display text-2xl text-white">
          <Swords className="w-6 h-6 text-red-400" /> Partie classée
        </h2>
        <button type="button" onClick={() => setBoard(category)} className="inline-flex items-center gap-1.5 text-sm text-amber-300 hover:text-amber-200">
          <Trophy className="w-4 h-4" /> Classement
        </button>
      </div>
      <p className="text-sm text-zinc-400">
        Un adversaire de ton niveau, trouvé en quelques secondes. Ton classement monte ou descend à chaque partie.
      </p>
      {mine && (
        <div className="grid grid-cols-3 gap-2">
          {mine.map((m) => (
            <div key={m.category} className={`rounded-xl border px-3 py-2 text-center ${m.category === category ? "border-amber-500/60 bg-amber-500/10" : "border-white/10 bg-zinc-950/60"}`}>
              <p className="text-[11px] uppercase tracking-wide text-zinc-500">{RATING_LABEL[m.category]}</p>
              <p className="text-lg font-bold text-white tabular-nums">
                {m.rating}
                {m.provisional && <span className="text-zinc-500">?</span>}
              </p>
              <p className="text-[11px] text-zinc-500">{m.games} partie{m.games > 1 ? "s" : ""}</p>
            </div>
          ))}
        </div>
      )}
      {seek ? (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/[0.06] p-4 space-y-3 text-center" aria-live="polite">
          <p className="flex items-center justify-center gap-2 text-white font-semibold">
            <Loader2 className="w-5 h-5 animate-spin text-red-400" /> Recherche d'un adversaire…
          </p>
          <p className="text-sm text-zinc-400">
            {RATING_LABEL[seek.category]} · ton classement {seek.rating} · {Math.round((Date.now() - seek.since) / 1000)} s
            {seek.waiting > 1 ? ` · ${seek.waiting - 1} autre${seek.waiting > 2 ? "s" : ""} en attente` : ""}
          </p>
          <Btn kind="ghost" onClick={onCancel}>
            <X className="w-4 h-4" /> Annuler
          </Btn>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5" role="radiogroup" aria-label="Cadence">
            {RATED_CLOCKS.map(([m, i]) => {
              const on = m === clock[0] && i === clock[1];
              return (
                <button
                  key={`${m}+${i}`}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setClock([m, i])}
                  className={`rounded-xl border py-2 text-sm font-semibold transition ${on ? "border-amber-500 bg-amber-500/15 text-white" : "border-white/10 text-zinc-300 hover:border-white/25"}`}
                >
                  {m}+{i}
                  <span className="block text-[10px] font-normal text-zinc-500">{RATING_LABEL[ratingCategory(m * 60, i)]}</span>
                </button>
              );
            })}
          </div>
          <Btn kind="primary" className="w-full !py-3.5 !text-base" onClick={() => (signedIn ? onSeek(clock[0], clock[1]) : onNeedAccount())}>
            <Swords className="w-5 h-5" /> Chercher un adversaire
            {r && <span className="text-white/70 font-normal">· {r.rating}</span>}
          </Btn>
        </>
      )}
      {board && <Leaderboard serverUrl={serverUrl} category={board} onCategory={setBoard} onClose={() => setBoard(null)} />}
    </Card>
  );
}

function Leaderboard({
  serverUrl,
  category,
  onCategory,
  onClose,
}: {
  serverUrl: string;
  category: RatingCategory;
  onCategory: (c: RatingCategory) => void;
  onClose: () => void;
}) {
  const [data, setData] = useState<LeaderboardResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    setData(null);
    void authed<LeaderboardResponse>(serverUrl, `/api/ratings/leaderboard?category=${category}`).then(setData, (e) =>
      setError(e instanceof Error ? e.message : "Classement indisponible."),
    );
  }, [serverUrl, category]);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={onClose}>
      <div role="dialog" aria-label="Classement" className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-3xl bg-zinc-900 border border-white/15 p-5 space-y-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-display text-2xl text-white">
            <Trophy className="w-6 h-6 text-amber-400" /> Classement
          </h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/10" aria-label="Fermer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-zinc-950 border border-white/10" role="tablist">
          {(Object.keys(RATING_LABEL) as RatingCategory[]).map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={c === category}
              onClick={() => onCategory(c)}
              className={`py-1.5 rounded-xl text-sm ${c === category ? "bg-amber-500 text-white font-bold" : "text-zinc-400 hover:text-white"}`}
            >
              {RATING_LABEL[c]}
            </button>
          ))}
        </div>
        {error && <p className="text-sm text-red-300">{error}</p>}
        {!data && !error && <Loader2 className="w-6 h-6 animate-spin text-zinc-500 mx-auto" />}
        {data && data.entries.length === 0 && (
          <p className="text-sm text-zinc-400 text-center py-6">Personne n'est encore classé ici : il faut 5 parties classées. À toi d'ouvrir le bal !</p>
        )}
        {data && (
          <ol className="space-y-1.5">
            {data.entries.map((e) => (
              <Row key={`${e.rank}-${e.name}`} e={e} />
            ))}
          </ol>
        )}
        {data?.me && !data.entries.some((e) => e.rank === data.me!.rank && e.name === data.me!.name) && (
          <div className="pt-2 border-t border-white/10">
            <Row e={data.me} />
          </div>
        )}
      </div>
    </div>
  );
}

function Row({ e }: { e: LeaderboardResponse["entries"][number] }) {
  const medal = e.rank === 1 ? "text-amber-300" : e.rank === 2 ? "text-zinc-300" : e.rank === 3 ? "text-orange-400" : "text-zinc-500";
  return (
    <li className="flex items-center gap-3 rounded-xl bg-zinc-950/60 border border-white/5 px-3 py-2">
      <span className={`w-7 text-right font-bold tabular-nums ${medal}`}>{e.rank}</span>
      <TitleAura id={e.title} small>
        <Avatar avatar={e.avatar ?? "knight"} color={e.color ?? "amber"} photo={e.photo ?? null} size="w-8 h-8" />
      </TitleAura>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-white truncate">{e.name}</span>
        {e.title && <TitleTag id={e.title} className="text-xs" />}
      </span>
      <span className="text-right">
        <span className="block font-bold text-white tabular-nums">{e.rating}</span>
        <span className="block text-[11px] text-zinc-500">{e.games} parties</span>
      </span>
    </li>
  );
}
