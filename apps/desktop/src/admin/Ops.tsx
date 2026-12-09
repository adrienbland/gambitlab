import { useState } from "react";
import { Ban, BellRing, Check, Shuffle, Trash2 } from "lucide-react";
import { ago, api, dateTime } from "./api";
import { Bars, LineChart } from "./charts";
import { Button, FIELD, Kpi, Panel } from "./parts";
import { Loading, useLoad } from "./pages";

/** Moderation, errors, site visitors and alerts: the day-to-day running of GambitLab. */

const go = (hash: string) => (location.hash = hash);
const lastDays = (n: number) => Array.from({ length: n }, (_, i) => new Date(Date.now() - (n - 1 - i) * 86_400_000).toISOString().slice(0, 10));

function Period({ value, onChange, choices = [1, 7, 30] }: { value: number; onChange: (n: number) => void; choices?: number[] }) {
  return (
    <div className="flex gap-1">
      {choices.map((d) => (
        <button key={d} type="button" onClick={() => onChange(d)} className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${value === d ? "bg-red-600 border-red-600 text-white" : "border-white/10 text-zinc-300 hover:bg-white/5"}`}>
          {d === 1 ? "24 h" : `${d} j`}
        </button>
      ))}
    </div>
  );
}

// ============================================================================ moderation
interface Report {
  id: string;
  body: string;
  created_at: number;
  room_code: string | null;
  mode_name: string | null;
  from_id: string | null;
  from_name: string | null;
  from_tag: string | null;
  to_id: string | null;
  to_name: string | null;
  to_tag: string | null;
}

export function Moderation({ onChanged }: { onChanged: () => void }) {
  const reports = useLoad<Report[]>("hub/reports");
  const contact = useLoad<{ id: string; at: number; reply: string; text: string }[]>("messages");
  const photos = useLoad<{ id: string; name: string; photo: string }[]>("photos");
  const blocks = useLoad<{ id: string; client: string; name?: string; reason: string; at?: number; ips: string[] }[]>("blocks");
  const act = async (path: string, body: unknown, reload: () => void) => {
    await api(path, body);
    reload();
    onChanged();
  };
  return (
    <div className="space-y-4">
      <Panel title={`Messages signalés${reports.data ? ` (${reports.data.length})` : ""}`}>
        {!reports.data ? (
          <Loading error={reports.error} />
        ) : reports.data.length ? (
          <ul className="space-y-2">
            {reports.data.map((r) => (
              <li key={r.id} className="rounded-xl bg-red-950/20 border border-red-900/40 p-3">
                <p className="text-sm break-words">{r.body}</p>
                <p className="text-xs text-zinc-400 mt-1.5 flex flex-wrap gap-x-2">
                  <span>
                    De{" "}
                    {r.from_id ? (
                      <button type="button" className="text-red-300 hover:underline" onClick={() => go(`#/joueurs/${r.from_id}`)}>
                        {r.from_name}#{r.from_tag}
                      </button>
                    ) : (
                      "?"
                    )}{" "}
                    à{" "}
                    {r.to_id ? (
                      <button type="button" className="text-red-300 hover:underline" onClick={() => go(`#/joueurs/${r.to_id}`)}>
                        {r.to_name}#{r.to_tag}
                      </button>
                    ) : (
                      "?"
                    )}
                  </span>
                  <span>· {dateTime(r.created_at)}</span>
                  {r.room_code && <span>· salle {r.room_code}</span>}
                </p>
                <div className="flex gap-2 mt-2">
                  <Button onClick={() => act(`hub/reports/${r.id}/dismiss`, {}, reports.reload)}>
                    <Check className="w-4 h-4" /> Rien de grave
                  </Button>
                  <Button kind="danger" onClick={() => act(`hub/reports/${r.id}/delete`, {}, reports.reload)}>
                    <Trash2 className="w-4 h-4" /> Supprimer le message
                  </Button>
                  {r.from_id && (
                    <Button kind="danger" onClick={() => go(`#/joueurs/${r.from_id}`)}>
                      <Ban className="w-4 h-4" /> Voir l'auteur
                    </Button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-zinc-500">Aucun message signalé.</p>
        )}
      </Panel>
      <div className="grid xl:grid-cols-2 gap-4">
        <Panel title={`Messages de contact${contact.data ? ` (${contact.data.length})` : ""}`}>
          {!contact.data ? (
            <Loading error={contact.error} />
          ) : contact.data.length ? (
            <ul className="space-y-2">
              {contact.data.map((m) => (
                <li key={m.id} className="rounded-xl bg-white/[0.03] p-3">
                  <p className="text-sm whitespace-pre-wrap break-words">{m.text}</p>
                  <p className="text-xs text-zinc-500 mt-1.5">
                    {dateTime(m.at)} · réponse à : <span className="select-all text-zinc-300">{m.reply || "aucune adresse"}</span>
                  </p>
                  <div className="mt-2">
                    <Button onClick={() => act("messages/remove", { id: m.id }, contact.reload)}>
                      <Check className="w-4 h-4" /> Traité
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-zinc-500">Boîte vide.</p>
          )}
        </Panel>
        <Panel title={`Blocages${blocks.data ? ` (${blocks.data.length})` : ""}`}>
          {!blocks.data ? (
            <Loading error={blocks.error} />
          ) : blocks.data.length ? (
            <ul className="text-sm divide-y divide-white/[0.06]">
              {blocks.data.map((b) => (
                <li key={b.id} className="py-2 flex items-center gap-3">
                  <button type="button" className="text-left flex-1 min-w-0" onClick={() => go(`#/appareils/${b.client}`)}>
                    <span className="block truncate">{b.name || b.client.slice(0, 12)}</span>
                    <span className="block text-xs text-zinc-500 truncate">{b.reason || "sans raison"}</span>
                  </button>
                  <Button onClick={() => act("blocks/remove", { id: b.id }, blocks.reload)}>Débloquer</Button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-zinc-500">Personne n'est bloqué.</p>
          )}
        </Panel>
      </div>
      <Panel title={`Photos de profil${photos.data ? ` (${photos.data.length})` : ""}`}>
        {!photos.data ? (
          <Loading error={photos.error} />
        ) : photos.data.length ? (
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(7rem,1fr))] gap-3">
            {photos.data.map((p) => (
              <li key={p.id} className="text-center">
                <img src={p.photo} alt="" className="w-full aspect-square rounded-xl object-cover bg-zinc-800" loading="lazy" />
                <p className="text-xs truncate mt-1">{p.name}</p>
                <button type="button" className="text-xs text-red-300 hover:underline" onClick={() => act("photos/remove", { id: p.id }, photos.reload)}>
                  Supprimer
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-zinc-500">Aucune photo envoyée.</p>
        )}
      </Panel>
    </div>
  );
}

// ============================================================================ errors
interface ProblemGroup {
  key: string;
  kind: string;
  route: string | null;
  status: number | null;
  count: number;
  first: number;
  last: number;
  versions: Record<string, number>;
  clients: number;
  sample: string | null;
}
const STATUS_HINT: Record<number, string> = { 400: "demande invalide", 401: "non connecté", 403: "refusé", 404: "introuvable", 409: "conflit", 413: "trop gros", 426: "app trop ancienne", 429: "trop de demandes", 500: "erreur du serveur", 502: "service indisponible", 503: "surchargé" };
const KIND_LABEL: Record<string, string> = { http: "Requête", rejected: "Refusé", admin_login_failed: "Connexion admin ratée", engine_failure: "Moteur bloqué" };

export function Errors() {
  const [days, setDays] = useState(7);
  const { data, error } = useLoad<{ groups: ProblemGroup[]; perDay: Record<string, number> }>(`hub/errors?days=${days}`, [days]);
  const span = lastDays(Math.max(days, 7));
  return (
    <div className="space-y-4">
      <Panel title="Erreurs par jour" right={<Period value={days} onChange={setDays} />}>
        {!data ? <Loading error={error} /> : <LineChart days={span} lines={[{ label: "Erreurs", color: "#f59e0b", values: span.map((d) => data.perDay[d] ?? 0) }]} height={150} />}
      </Panel>
      <Panel title="Regroupées par type">
        {!data ? (
          <Loading error={error} />
        ) : data.groups.length ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[48rem]">
              <thead className="text-xs text-zinc-500 text-left">
                <tr>
                  <th className="font-medium py-2">Quoi</th>
                  <th className="font-medium text-right">Nombre</th>
                  <th className="font-medium text-right">Appareils</th>
                  <th className="font-medium pl-4">Versions</th>
                  <th className="font-medium">Dernière</th>
                </tr>
              </thead>
              <tbody>
                {data.groups.map((g) => (
                  <tr key={g.key} className="border-t border-white/[0.06] align-top">
                    <td className="py-2 pr-3">
                      <span className={(g.status ?? 0) >= 500 || g.kind === "engine_failure" ? "text-red-300" : "text-zinc-100"}>
                        {KIND_LABEL[g.kind] ?? g.kind} {g.status ?? ""} {g.route ?? ""}
                      </span>
                      {g.status && STATUS_HINT[g.status] && <span className="block text-xs text-zinc-500">{STATUS_HINT[g.status]}</span>}
                      {g.sample && <span className="block text-xs text-zinc-500 break-all">{g.sample}</span>}
                    </td>
                    <td className="text-right tabular-nums">{g.count}</td>
                    <td className="text-right tabular-nums">{g.clients}</td>
                    <td className="pl-4 text-xs text-zinc-400">
                      {Object.entries(g.versions)
                        .sort((a, b) => b[1] - a[1])
                        .slice(0, 4)
                        .map(([v, n]) => `${v} (${n})`)
                        .join(", ") || "–"}
                    </td>
                    <td className="text-xs text-zinc-400 whitespace-nowrap">{ago(g.last)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-zinc-500">Aucune erreur sur la période.</p>
        )}
        <p className="text-xs text-zinc-500 mt-3">Le serveur garde ses journaux 30 jours. Les « 426 » viennent d'apps trop anciennes qui doivent se mettre à jour.</p>
      </Panel>
    </div>
  );
}

// ============================================================================ site visitors
interface VisitReport {
  daily: { day: string; views: number; uniques: number }[];
  pages: { path: string; views: number; uniques: number }[];
  referrers: { host: string; n: number }[];
  downloads: { platform: string; kind: string; n: number }[];
}
const PAGE_LABEL: Record<string, string> = { "/": "Accueil", "/app/": "Version web", "/v2": "Ébauche v2", "/nouveautes": "Nouveautés", "/aide": "Aide", "/contact": "Contact", "/compte": "Compte", "/confidentialite": "Confidentialité", "/conditions": "Conditions", "/mentions-legales": "Mentions légales", "/licences": "Licences", "/signature-du-code": "Signature du code" };

export function Visitors() {
  const [days, setDays] = useState(30);
  const { data, error } = useLoad<VisitReport>(`hub/visits?days=${days}`, [days]);
  if (!data) return <Loading error={error} />;
  const span = lastDays(days === 1 ? 7 : days);
  const byDay = Object.fromEntries(data.daily.map((d) => [d.day, d]));
  const total = (k: "views" | "uniques") => data.daily.reduce((s, d) => s + d[k], 0);
  const dl = data.downloads.filter((d) => d.kind === "téléchargement").reduce((s, d) => s + d.n, 0);
  const upd = data.downloads.filter((d) => d.kind !== "téléchargement").reduce((s, d) => s + d.n, 0);
  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Period value={days} onChange={setDays} choices={[1, 7, 30, 90]} />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        <Kpi label="Pages vues" value={total("views")} />
        <Kpi label="Visiteurs (par jour, cumulés)" value={total("uniques")} />
        <Kpi label="Téléchargements" value={dl} />
        <Kpi label="Mises à jour des apps" value={upd} />
      </div>
      <Panel title="Visites par jour">
        <LineChart
          days={span}
          lines={[
            { label: "Pages vues", color: "#a1a1aa", values: span.map((d) => byDay[d]?.views ?? 0) },
            { label: "Visiteurs", color: "#ef4444", values: span.map((d) => byDay[d]?.uniques ?? 0) },
          ]}
        />
      </Panel>
      <div className="grid md:grid-cols-3 gap-4">
        <Panel title="Pages">
          <Bars items={data.pages.map((p) => [PAGE_LABEL[p.path] ?? p.path, p.views])} />
        </Panel>
        <Panel title="Venus de">
          <Bars items={data.referrers.map((r) => [r.host, r.n])} color="#60a5fa" empty="Personne ne vient d'un autre site pour l'instant." />
        </Panel>
        <Panel title="Téléchargements">
          <Bars items={data.downloads.map((d) => [`${d.platform} · ${d.kind}`, d.n])} color="#f59e0b" />
        </Panel>
      </div>
      <p className="text-xs text-zinc-500">
        Sans traqueur ni cookie : un compteur par jour et par page. Un visiteur est reconnu le temps d'une journée par une empreinte brouillée de son adresse et de son navigateur, jamais enregistrée. Les robots ne sont pas comptés. Compté depuis la mise en place.
      </p>
    </div>
  );
}

// ============================================================================ alerts
interface AlertState {
  settings: { enabled: boolean; url: string; publicUrl: string; topic: string; discord: string; telegramToken: string; telegramChat: string; kinds: Record<string, boolean> };
  kinds: Record<string, string>;
  sent: { at: number; kind: string; title: string; ok: boolean }[];
}
type Editable = Omit<AlertState["settings"], "discord" | "telegramToken">;

/** Where the alerts go: Discord, Telegram and/or ntfy, each optional; secrets never come back here */
export function Alerts() {
  const { data, error, reload } = useLoad<AlertState>("hub/alerts");
  const [draft, setDraft] = useState<Editable | null>(null);
  const [discord, setDiscord] = useState("");
  const [token, setToken] = useState("");
  const [flash, setFlash] = useState("");
  if (!data) return <Loading error={error} />;
  const { discord: dSet, telegramToken: tSet, ...base } = data.settings;
  const s: Editable = draft ?? base;
  const set = (patch: Partial<Editable>) => setDraft({ ...s, ...patch });
  const dirty = !!draft || !!discord || !!token;
  const save = (extra: Record<string, unknown> = {}) =>
    api("hub/alerts", { ...s, ...(discord ? { discord } : {}), ...(token ? { telegramToken: token } : {}), ...extra })
      .then(() => (setDraft(null), setDiscord(""), setToken(""), setFlash("Enregistré."), reload()))
      .catch((e: Error) => setFlash(e.message));
  const anyChannel = !!data.settings.topic || !!dSet || (!!tSet && !!data.settings.telegramChat);
  return (
    <div className="grid xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-4">
      <div className="space-y-4">
        <Panel title="Alertes sur ton téléphone">
          <div className="space-y-3 text-sm">
            <label className="flex items-center gap-3">
              <input type="checkbox" className="w-5 h-5 accent-red-600" checked={s.enabled} onChange={(e) => set({ enabled: e.target.checked })} />
              <span>Envoyer les alertes</span>
            </label>
            <fieldset className="space-y-1.5">
              <legend className="text-zinc-400 text-xs mb-1">Quand prévenir</legend>
              {Object.entries(data.kinds).map(([k, label]) => (
                <label key={k} className="flex items-center gap-3">
                  <input type="checkbox" className="w-4 h-4 accent-red-600" checked={s.kinds[k] ?? true} onChange={(e) => set({ kinds: { ...s.kinds, [k]: e.target.checked } })} />
                  {label}
                </label>
              ))}
            </fieldset>
            <div className="flex flex-wrap gap-2 pt-1">
              <Button kind="primary" onClick={() => save()} disabled={!dirty}>
                Enregistrer
              </Button>
              <Button onClick={() => api<{ ok: boolean }>("hub/alerts/test", {}).then((r) => setFlash(r.ok ? "Test envoyé : regarde ton téléphone." : "Échec de l'envoi sur tous les canaux. Vérifie-les (et enregistre d'abord)."))} disabled={!anyChannel}>
                <BellRing className="w-4 h-4" /> Envoyer un test
              </Button>
            </div>
            {flash && <p className="text-emerald-300">{flash}</p>}
            {data.settings.enabled && !anyChannel && <p className="text-amber-300">Les alertes sont activées mais aucun canal n'est réglé : rien ne peut partir.</p>}
          </div>
        </Panel>

        <Panel title="Discord" right={dSet ? <span className="text-xs text-emerald-300">réglé</span> : null}>
          <div className="space-y-2 text-sm">
            <p className="text-xs text-zinc-400">
              Le plus simple sur iPhone. Dans ton serveur Discord : un salon privé → Modifier le salon → Intégrations → Webhooks → Nouveau webhook → « Copier l'URL du webhook ». Colle-la ici. Les notifications de l'app Discord font le reste.
            </p>
            <input className={FIELD} value={discord} placeholder={dSet ? "Lien enregistré (colle un nouveau pour le changer)" : "https://discord.com/api/webhooks/…"} onChange={(e) => setDiscord(e.target.value.trim())} />
            {dSet && (
              <button type="button" className="text-xs text-red-300 hover:underline" onClick={() => save({ discord: "-" })}>
                Retirer Discord
              </button>
            )}
          </div>
        </Panel>

        <Panel title="Telegram" right={tSet && data.settings.telegramChat ? <span className="text-xs text-emerald-300">réglé</span> : tSet ? <span className="text-xs text-amber-300">conversation à trouver</span> : null}>
          <div className="space-y-2 text-sm">
            <p className="text-xs text-zinc-400">
              Dans Telegram, écris à @BotFather → /newbot → choisis un nom : il te donne un jeton. Colle-le ici et enregistre, puis envoie n'importe quel message à ton nouveau bot et clique « Trouver la conversation ».
            </p>
            <input className={FIELD} value={token} placeholder={tSet ? "Jeton enregistré (colle un nouveau pour le changer)" : "123456789:AA…"} onChange={(e) => setToken(e.target.value.trim())} />
            <div className="flex flex-wrap items-center gap-2">
              <Button disabled={!tSet} onClick={() => api<{ chat: string }>("hub/alerts/telegram-chat", {}).then((r) => (setFlash(`Conversation trouvée (${r.chat}).`), reload())).catch((e: Error) => setFlash(e.message))}>
                Trouver la conversation
              </Button>
              {data.settings.telegramChat && <span className="text-xs text-zinc-400">conversation {data.settings.telegramChat}</span>}
              {tSet && (
                <button type="button" className="text-xs text-red-300 hover:underline" onClick={() => save({ telegramToken: "-", telegramChat: "" })}>
                  Retirer Telegram
                </button>
              )}
            </div>
          </div>
        </Panel>

        <Panel title="ntfy" right={data.settings.topic ? <span className="text-xs text-emerald-300">réglé</span> : null}>
          <div className="space-y-2 text-sm">
            <label className="block">
              <span className="text-zinc-400 text-xs">Serveur (vu depuis le serveur GambitLab)</span>
              <input className={`${FIELD} mt-1`} value={s.url} onChange={(e) => set({ url: e.target.value })} />
            </label>
            <label className="block">
              <span className="text-zinc-400 text-xs">Le même serveur, tel que ton téléphone le voit</span>
              <input className={`${FIELD} mt-1`} value={s.publicUrl} placeholder="https://ntfy.sh" onChange={(e) => set({ publicUrl: e.target.value.trim() })} />
            </label>
            <Button kind="ghost" onClick={() => set({ url: "https://ntfy.sh", publicUrl: "https://ntfy.sh" })}>
              Passer par ntfy.sh
            </Button>
            <label className="block">
              <span className="text-zinc-400 text-xs">Sujet (vide = pas de ntfy)</span>
              <span className="flex gap-2 mt-1">
                <input className={FIELD} value={s.topic} placeholder="gambitlab-…" onChange={(e) => set({ topic: e.target.value.replace(/[^A-Za-z0-9_-]/g, "") })} />
                <Button
                  onClick={() => {
                    const bytes = crypto.getRandomValues(new Uint8Array(12));
                    set({ topic: `gambitlab-${[...bytes].map((b) => (b % 36).toString(36)).join("")}` });
                  }}
                  title="Tirer un sujet au hasard"
                >
                  <Shuffle className="w-4 h-4" />
                </Button>
              </span>
            </label>
            <p className="text-xs text-zinc-500">
              Sur iPhone, ntfy ne réveille pas toujours l'app : si les messages n'arrivent que quand l'app est ouverte, préfère Discord ou Telegram. Une panne complète du serveur ne peut pas être signalée par lui-même.
            </p>
          </div>
        </Panel>
      </div>
      <Panel title="Dernières alertes">
        {data.sent.length ? (
          <ul className="text-sm space-y-1">
            {data.sent.map((a, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-xs text-zinc-500 w-24 shrink-0">{dateTime(a.at)}</span>
                <span className={a.ok ? "" : "text-red-300"}>
                  {a.title}
                  {!a.ok && " (échec)"}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-zinc-500">Aucune depuis le dernier démarrage du serveur.</p>
        )}
      </Panel>
    </div>
  );
}
