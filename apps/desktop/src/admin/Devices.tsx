import { useMemo, useState } from "react";
import { Ban, Search, UserRound } from "lucide-react";
import { ago, api, date, dateTime, EVENT_LABEL, type DeviceDetail, type DeviceRow } from "./api";
import { LineChart } from "./charts";
import { Button, Dialog, FIELD, Kpi, Panel } from "./parts";
import { Loading, useLoad } from "./pages";

/**
 * Every installation the server has seen in the last 30 days, with or without an account: the
 * name chosen in the app, its version, how much it is used, its online games and its addresses.
 * Games against the bots stay on the player's computer: the server never sees them.
 */
export function Devices() {
  const { data, error } = useLoad<DeviceRow[]>("hub/devices");
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"none" | "all" | "account" | "blocked">("none");
  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return (data ?? [])
      .filter((d) => (filter === "none" ? !d.account : filter === "account" ? !!d.account : filter === "blocked" ? !!d.blocked : true))
      .filter((d) => !needle || `${d.name ?? ""} ${d.client} ${(d.ips ?? []).join(" ")}`.toLowerCase().includes(needle));
  }, [data, q, filter]);
  if (!data) return <Loading error={error} />;
  const week = Date.now() - 7 * 86_400_000;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <Kpi label="Appareils (30 jours)" value={data.length} />
        <Kpi label="Sans compte" value={data.filter((d) => !d.account).length} />
        <Kpi label="Vus cette semaine" value={data.filter((d) => d.lastSeen >= week).length} />
        <Kpi label="Bloqués" value={data.filter((d) => d.blocked).length} />
      </div>
      <Panel>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <label className="relative flex-1 min-w-[12rem]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input className={`${FIELD} pl-9`} placeholder="Nom choisi dans l'app, identifiant ou adresse" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          {(
            [
              ["none", "Sans compte"],
              ["account", "Avec compte"],
              ["blocked", "Bloqués"],
              ["all", "Tous"],
            ] as const
          ).map(([id, label]) => (
            <button key={id} type="button" onClick={() => setFilter(id)} className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${filter === id ? "bg-red-600 border-red-600 text-white" : "border-white/10 text-zinc-300 hover:bg-white/5"}`}>
              {label}
            </button>
          ))}
        </div>
        <p className="text-xs text-zinc-500 mb-2">
          {rows.length} appareil{rows.length > 1 ? "s" : ""}. Les parties contre les bots restent sur l'ordinateur du joueur : seules les parties en ligne passent par le serveur.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[50rem]">
            <thead className="text-xs text-zinc-500 text-left">
              <tr>
                <th className="font-medium py-2">Nom dans l'app</th>
                <th className="font-medium">Compte</th>
                <th className="font-medium">Version</th>
                <th className="font-medium">Vu</th>
                <th className="font-medium">Premier passage</th>
                <th className="font-medium text-right">Requêtes</th>
                <th className="font-medium text-right">Erreurs</th>
                <th className="font-medium text-right">En ligne</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((d) => (
                <tr key={d.client} onClick={() => (location.hash = `#/appareils/${d.client}`)} className="border-t border-white/[0.06] hover:bg-white/[0.04] cursor-pointer">
                  <td className="py-2">
                    <span className="flex items-center gap-2">
                      {d.name || <span className="text-zinc-500">sans nom</span>}
                      {d.blocked && <Ban className="w-3.5 h-3.5 text-red-400" aria-label="Bloqué" />}
                    </span>
                    <span className="block text-[11px] text-zinc-600">{d.client.slice(0, 12)}…</span>
                  </td>
                  <td>{d.account ? `${d.account.name}#${d.account.tag}` : <span className="text-zinc-500">–</span>}</td>
                  <td className="text-zinc-400">{d.version ?? "–"}</td>
                  <td className="text-zinc-400 whitespace-nowrap">{ago(d.lastSeen)}</td>
                  <td className="text-zinc-400 whitespace-nowrap">{date(d.firstSeen)}</td>
                  <td className="text-right tabular-nums">{d.requests}</td>
                  <td className={`text-right tabular-nums ${d.errors ? "text-amber-300" : ""}`}>{d.errors}</td>
                  <td className="text-right tabular-nums">{d.games}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}

export function DevicePage({ client }: { client: string }) {
  const { data: d, error, reload } = useLoad<DeviceDetail>(`hub/devices/${client}`, [client]);
  const [blocking, setBlocking] = useState(false);
  const [reason, setReason] = useState("");
  const [flash, setFlash] = useState("");
  if (!d) return <Loading error={error} />;
  const days = Array.from({ length: 30 }, (_, i) => new Date(Date.now() - (29 - i) * 86_400_000).toISOString().slice(0, 10));
  const s = d.stat;
  // The same event over and over (a retrying app) shows once, with its count
  const grouped: Array<DeviceDetail["events"][number] & { n: number; last: number }> = [];
  for (const e of d.events) {
    const prev = grouped.at(-1);
    if (prev && prev.kind === e.kind && prev.route === e.route && prev.status === e.status && prev.detail === e.detail) {
      prev.n++;
      prev.last = e.t;
    } else grouped.push({ ...e, n: 1, last: e.t });
  }
  return (
    <div className="space-y-4">
      <Panel>
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <p className="text-lg font-semibold">{s?.name || "Appareil sans nom"}</p>
            <p className="text-xs text-zinc-500 break-all">{client}</p>
          </div>
          {d.account ? (
            <a href={`#/joueurs/${d.account.id}`} className="flex items-center gap-1.5 text-sm rounded-lg bg-white/[0.06] px-3 py-1.5 hover:bg-white/10">
              <UserRound className="w-4 h-4" />
              {d.account.name}#{d.account.tag}
            </a>
          ) : (
            <span className="text-sm text-zinc-400 rounded-lg bg-white/[0.04] px-3 py-1.5">Sans compte</span>
          )}
          <div className="ml-auto">
            {d.blocked ? (
              <Button kind="danger" onClick={() => api("blocks/remove", { id: d.blocked!.id }).then(() => (setFlash("Débloqué."), reload()))}>
                <Ban className="w-4 h-4" /> Débloquer
              </Button>
            ) : (
              <Button kind="danger" onClick={() => setBlocking(true)}>
                <Ban className="w-4 h-4" /> Bloquer
              </Button>
            )}
          </div>
        </div>
        {d.blocked && <p className="mt-2 text-sm text-red-300">Bloqué{d.blocked.reason ? ` : ${d.blocked.reason}` : ""}</p>}
        {flash && <p className="mt-2 text-sm text-emerald-300">{flash}</p>}
      </Panel>
      {s && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          <Kpi label="Version" value={s.version ?? "–"} />
          <Kpi label="Premier passage" value={date(s.firstSeen)} />
          <Kpi label="Vu" value={ago(s.lastSeen)} />
          <Kpi label="Requêtes" value={s.requests} />
          <Kpi label="Erreurs" value={s.errors} />
          <Kpi label="Parties en ligne" value={s.games} />
        </div>
      )}
      <div className="grid xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-4">
        <Panel title="Activité, 30 jours">
          <LineChart
            days={days}
            lines={[
              { label: "Requêtes", color: "#a1a1aa", values: days.map((k) => d.days[k]?.requests ?? 0) },
              { label: "Erreurs", color: "#f59e0b", values: days.map((k) => d.days[k]?.errors ?? 0) },
              { label: "Parties en ligne", color: "#ef4444", values: days.map((k) => d.days[k]?.games ?? 0) },
            ]}
          />
          {s?.ips?.length ? <p className="text-xs text-zinc-500 mt-3">Dernières adresses : {s.ips.join(", ")}</p> : null}
        </Panel>
        <Panel title="Ce qu'il a fait">
          {d.events.length ? (
            <ul className="text-sm divide-y divide-white/[0.06] max-h-[26rem] overflow-y-auto">
              {grouped.map((e, i) => (
                <li key={i} className="py-1.5 flex gap-3">
                  <span className="text-xs text-zinc-500 w-24 shrink-0 tabular-nums">{dateTime(e.t)}</span>
                  <span className={e.kind === "http" || (e.status ?? 0) >= 400 ? "text-amber-300" : ""}>
                    {EVENT_LABEL[e.kind] ?? e.kind}
                    {e.kind === "http" && ` ${e.status} ${e.route ?? ""}`}
                    {e.detail && <span className="text-zinc-400"> · {e.detail}</span>}
                    {e.n > 1 && <span className="ml-1.5 text-xs text-zinc-400">×{e.n} (depuis {dateTime(e.last)})</span>}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-zinc-500">Rien d'autre que des requêtes ordinaires (comptées dans la courbe).</p>
          )}
        </Panel>
      </div>
      {blocking && (
        <Dialog title="Bloquer cet appareil" onClose={() => setBlocking(false)}>
          <form
            className="space-y-3"
            onSubmit={async (e) => {
              e.preventDefault();
              try {
                await api("blocks", { client, reason });
                setFlash("Appareil bloqué.");
                setBlocking(false);
                reload();
              } catch (err) {
                setFlash((err as Error).message);
              }
            }}
          >
            <label className="block text-sm text-zinc-300">
              Raison (gardée dans le journal)
              <input autoFocus className={`${FIELD} mt-1.5`} value={reason} onChange={(e) => setReason(e.target.value)} />
            </label>
            <div className="flex justify-end gap-2">
              <Button kind="ghost" onClick={() => setBlocking(false)}>
                Annuler
              </Button>
              <button type="submit" className="px-3 py-1.5 rounded-lg text-sm font-medium bg-red-600 hover:bg-red-500 text-white">
                Bloquer
              </button>
            </div>
          </form>
        </Dialog>
      )}
    </div>
  );
}
