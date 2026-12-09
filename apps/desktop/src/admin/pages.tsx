import { useEffect, useMemo, useState } from "react";
import { ArrowDownUp, NotebookPen, Search } from "lucide-react";
import { ACTION_LABEL, ago, api, SignedOut, CATEGORY_LABEL, date, dateTime, MODE_LABEL, PROVIDER_LABEL, type AuditRow, type GameRow, type Stats, type UserRow } from "./api";
import { Bars, LineChart } from "./charts";
import { FIELD, Kpi, Panel, PlayerChip, Replay, resultClass, resultText } from "./parts";

const go = (hash: string) => (location.hash = hash);

/** Shows what a page loads, its error, or a short wait */
function useLoad<T>(path: string, deps: unknown[] = []): { data: T | null; error: string; reload: () => void } {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");
  const [n, setN] = useState(0);
  useEffect(() => {
    let live = true;
    api<T>(path)
      .then((d) => live && (setData(d), setError("")))
      .catch((e: Error) => {
        if (live && !(e instanceof SignedOut)) setError(e.message);
      });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, n, ...deps]);
  return { data, error, reload: () => setN((x) => x + 1) };
}
export { useLoad };

export function Loading({ error }: { error?: string }) {
  return <p className={`text-sm ${error ? "text-red-400" : "text-zinc-500"}`}>{error || "Chargement…"}</p>;
}

// ============================================================================ dashboard
export function Dashboard() {
  const { data: s, error } = useLoad<Stats>("hub/stats");
  if (!s) return <Loading error={error} />;
  const v = (k: keyof Stats["series"]) => s.days.map((d) => s.series[k][d] ?? 0);
  const sum = (k: keyof Stats["series"]) => v(k).reduce((a, b) => a + b, 0);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2">
        <Kpi label="Comptes" value={s.kpi.accounts} hint={`+${sum("signups")} en 60 j`} />
        <Kpi label="Actifs aujourd'hui" value={s.kpi.active1} />
        <Kpi label="Actifs 7 jours" value={s.kpi.active7} />
        <Kpi label="Actifs 30 jours" value={s.kpi.active30} />
        <Kpi label="Parties (total)" value={s.kpi.games} hint="dans les sauvegardes" />
        <Kpi label="Parties 7 jours" value={s.kpi.games7} />
        <Kpi label="Appareils 7 jours" value={s.kpi.devices7} hint="avec ou sans compte" />
        <Kpi label="Joueurs classés" value={s.kpi.rated} />
      </div>
      <div className="grid xl:grid-cols-2 gap-4">
        <Panel title="Joueurs, 60 jours">
          <LineChart
            days={s.days}
            lines={[
              { label: "Actifs", color: "#ef4444", values: v("active") },
              { label: "Inscriptions", color: "#60a5fa", values: v("signups") },
            ]}
          />
        </Panel>
        <Panel title="Parties et synchros, 60 jours">
          <LineChart
            days={s.days}
            lines={[
              { label: "Parties jouées", color: "#f59e0b", values: v("games") },
              { label: "Synchros", color: "#a78bfa", values: v("syncs") },
            ]}
          />
        </Panel>
      </div>
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
        <Panel title="Modes, 30 jours">
          <Bars items={s.modes.map(([m, n]) => [MODE_LABEL[m] ?? m, n])} />
        </Panel>
        <Panel title="Versions, 7 jours">
          <Bars items={s.versions} color="#a1a1aa" />
        </Panel>
        <Panel title="Plateformes, 30 jours">
          <Bars items={s.platforms.map((p) => [p.platform ?? "?", p.n])} color="#60a5fa" empty="Rempli à mesure que les joueurs se connectent." />
        </Panel>
        <Panel title="Meilleurs classements">
          {s.top.length ? (
            <ol className="space-y-1 text-sm">
              {s.top.map((t, i) => (
                <li key={`${t.id}${t.category}`}>
                  <button type="button" onClick={() => go(`#/joueurs/${t.id}`)} className="w-full flex gap-2 hover:bg-white/5 rounded px-1">
                    <span className="text-zinc-500 w-4 tabular-nums">{i + 1}</span>
                    <span className="truncate">
                      {t.name}
                      <span className="text-zinc-500">#{t.tag}</span>
                    </span>
                    <span className="ml-auto text-zinc-400 text-xs">{CATEGORY_LABEL[t.category] ?? t.category}</span>
                    <b className="tabular-nums">{Math.round(t.r)}</b>
                  </button>
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-sm text-zinc-500">Aucune partie classée pour l'instant.</p>
          )}
        </Panel>
      </div>
    </div>
  );
}

// ============================================================================ players
type Sort = "last_seen" | "created_at" | "games" | "rating" | "name";
const SORTS: [Sort, string][] = [
  ["last_seen", "Vu récemment"],
  ["created_at", "Inscrits récemment"],
  ["games", "Le plus de parties"],
  ["rating", "Meilleur classement"],
  ["name", "Nom"],
];
const bestRating = (u: UserRow) => Math.max(0, ...Object.values(u.ratings).map((r) => r.r));

export function Players() {
  const { data, error } = useLoad<UserRow[]>("hub/users");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("last_seen");
  const [filter, setFilter] = useState<"all" | "active" | "rename" | "note">("all");
  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const week = Date.now() - 7 * 86_400_000;
    return (data ?? [])
      .filter((u) => !needle || `${u.name}#${u.tag} ${u.id}`.toLowerCase().includes(needle))
      .filter((u) => (filter === "active" ? u.last_seen >= week : filter === "rename" ? u.must_rename : filter === "note" ? !!u.note : true))
      .sort((a, b) =>
        sort === "name" ? a.name.localeCompare(b.name, "fr") : sort === "games" ? b.games - a.games : sort === "rating" ? bestRating(b) - bestRating(a) : (b[sort] as number) - (a[sort] as number),
      );
  }, [data, q, sort, filter]);
  if (!data) return <Loading error={error} />;
  return (
    <Panel>
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <label className="relative flex-1 min-w-[12rem]">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input className={`${FIELD} pl-9`} placeholder="Pseudo, pseudo#numéro ou identifiant" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        {(
          [
            ["all", "Tous"],
            ["active", "Actifs 7 j"],
            ["rename", "À renommer"],
            ["note", "Avec une note"],
          ] as const
        ).map(([id, label]) => (
          <button key={id} type="button" onClick={() => setFilter(id)} className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${filter === id ? "bg-red-600 border-red-600 text-white" : "border-white/10 text-zinc-300 hover:bg-white/5"}`}>
            {label}
          </button>
        ))}
        <label className="flex items-center gap-1.5 text-xs text-zinc-400">
          <ArrowDownUp className="w-3.5 h-3.5" />
          <select className="bg-zinc-950 border border-white/10 rounded-lg px-2 py-1.5 text-sm text-zinc-100" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            {SORTS.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="text-xs text-zinc-500 mb-2">
        {rows.length} compte{rows.length > 1 ? "s" : ""} sur {data.length}
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[52rem]">
          <thead className="text-xs text-zinc-500 text-left">
            <tr>
              <th className="font-medium py-2">Joueur</th>
              <th className="font-medium">Vu</th>
              <th className="font-medium">Inscrit</th>
              <th className="font-medium text-right">Parties</th>
              <th className="font-medium text-right">Bullet</th>
              <th className="font-medium text-right">Blitz</th>
              <th className="font-medium text-right">Rapide</th>
              <th className="font-medium text-right">Problèmes</th>
              <th className="font-medium pl-4">Connexion</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((u) => (
              <tr key={u.id} onClick={() => go(`#/joueurs/${u.id}`)} className="border-t border-white/[0.06] hover:bg-white/[0.04] cursor-pointer">
                <td className="py-2 pr-3">
                  <span className="flex items-center gap-2">
                    <PlayerChip u={u} />
                    {!!u.must_rename && <span className="text-[10px] uppercase font-bold text-amber-300 bg-amber-500/10 rounded px-1.5 py-0.5">à renommer</span>}
                    {u.note && <NotebookPen className="w-3.5 h-3.5 text-zinc-500 shrink-0" aria-label="Note admin" />}
                  </span>
                </td>
                <td className="text-zinc-400 whitespace-nowrap">{ago(u.last_seen)}</td>
                <td className="text-zinc-400 whitespace-nowrap">{date(u.created_at)}</td>
                <td className="text-right tabular-nums">{u.games}</td>
                {(["bullet", "blitz", "rapid"] as const).map((c) => (
                  <td key={c} className="text-right tabular-nums">
                    {u.ratings[c] ? u.ratings[c]!.r : <span className="text-zinc-600">–</span>}
                  </td>
                ))}
                <td className="text-right tabular-nums">{u.puzzle_r ? Math.round(u.puzzle_r) : <span className="text-zinc-600">–</span>}</td>
                <td className="pl-4 text-zinc-400 text-xs">{(u.providers ?? "").split(",").filter(Boolean).map((p) => PROVIDER_LABEL[p] ?? p).join(", ") || "–"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

// ============================================================================ games
export function Games() {
  const [mode, setMode] = useState("");
  const { data, error } = useLoad<Array<GameRow & { userId: string; name: string; tag: string }>>(`hub/games${mode ? `?mode=${mode}` : ""}`, [mode]);
  const [open, setOpen] = useState<(GameRow & { userId: string }) | null>(null);
  return (
    <Panel
      title="Toutes les parties"
      right={
        <select className="bg-zinc-950 border border-white/10 rounded-lg px-2 py-1.5 text-sm" value={mode} onChange={(e) => setMode(e.target.value)} aria-label="Mode">
          <option value="">Tous les modes</option>
          {Object.entries(MODE_LABEL).map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      }
    >
      {!data ? (
        <Loading error={error} />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[46rem]">
            <thead className="text-xs text-zinc-500 text-left">
              <tr>
                <th className="font-medium py-2">Date</th>
                <th className="font-medium">Compte</th>
                <th className="font-medium">Mode</th>
                <th className="font-medium">Blancs – Noirs</th>
                <th className="font-medium">Résultat</th>
                <th className="font-medium">Ouverture</th>
              </tr>
            </thead>
            <tbody>
              {data.map((g) => (
                <tr key={`${g.userId}${g.id}`} onClick={() => g.hasPgn && setOpen(g)} className={`border-t border-white/[0.06] ${g.hasPgn ? "hover:bg-white/[0.04] cursor-pointer" : ""}`}>
                  <td className="py-2 text-zinc-400 whitespace-nowrap">{dateTime(g.at)}</td>
                  <td>
                    <button type="button" className="hover:underline" onClick={(e) => (e.stopPropagation(), go(`#/joueurs/${g.userId}`))}>
                      {g.name}
                      <span className="text-zinc-500">#{g.tag}</span>
                    </button>
                  </td>
                  <td className="text-zinc-400">
                    {MODE_LABEL[g.mode] ?? g.mode}
                    {g.bot ? ` ${g.bot}` : ""}
                  </td>
                  <td className="truncate max-w-[16rem]">
                    {g.white} – {g.black}
                  </td>
                  <td className={resultClass(g.playerResult)}>{resultText(g)}</td>
                  <td className="text-zinc-400 truncate max-w-[14rem]">{g.opening || "–"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {!data.length && <p className="text-sm text-zinc-500 py-3">Aucune partie.</p>}
        </div>
      )}
      {open && <Replay userId={open.userId} game={open} onClose={() => setOpen(null)} />}
    </Panel>
  );
}

// ============================================================================ journal
export function Journal() {
  const [action, setAction] = useState("");
  const { data, error } = useLoad<AuditRow[]>(`hub/audit${action ? `?action=${action}` : ""}`, [action]);
  return (
    <Panel
      title="Journal de l'admin"
      right={
        <select className="bg-zinc-950 border border-white/10 rounded-lg px-2 py-1.5 text-sm" value={action} onChange={(e) => setAction(e.target.value)} aria-label="Action">
          <option value="">Toutes les actions</option>
          {Object.entries(ACTION_LABEL).map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      }
    >
      {!data ? (
        <Loading error={error} />
      ) : data.length ? (
        <ul className="text-sm divide-y divide-white/[0.06]">
          {data.map((a, i) => (
            <li key={i} className="py-2 flex flex-wrap gap-x-3 gap-y-0.5 items-baseline">
              <span className="text-zinc-500 text-xs tabular-nums w-28 shrink-0">{dateTime(a.at)}</span>
              <span className="font-medium">{ACTION_LABEL[a.action] ?? a.action}</span>
              {a.user_id && a.name && (
                <button type="button" className="text-red-300 hover:underline" onClick={() => go(`#/joueurs/${a.user_id}`)}>
                  {a.name}#{a.tag}
                </button>
              )}
              {a.detail && <span className="text-zinc-400 break-all">{a.detail}</span>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-zinc-500">Le journal se remplit avec les actions faites dans l'admin.</p>
      )}
    </Panel>
  );
}
