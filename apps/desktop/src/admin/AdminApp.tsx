import { useCallback, useEffect, useRef, useState } from "react";
import { AlertTriangle, ArrowLeft, BarChart3, Bell, BookOpen, History, LayoutDashboard, LogOut, MonitorSmartphone, Rocket, Search, ShieldAlert, Swords, Users } from "lucide-react";
import { LogoMark } from "../components/ui";
import { api, onSignedOut } from "./api";
import { Dashboard, Games, Journal, Players } from "./pages";
import { PlayerPage } from "./PlayerPage";
import { DevicePage, Devices } from "./Devices";
import { Alerts, Errors, Moderation, Visitors } from "./Ops";
import { Versions } from "./Versions";
import { Content } from "./Content";
import { FIELD, PlayerChip } from "./parts";

/**
 * The admin hub: sign-in, then the dashboard, the accounts (with each player's page), every
 * game and the journal. Pages are addressed by the hash (#/joueurs/<id>) so they can be shared
 * between tabs and kept on reload. Versions and moderation stay in the first admin for now.
 */

type Page = "dashboard" | "players" | "player" | "devices" | "device" | "games" | "journal" | "moderation" | "errors" | "visitors" | "alerts" | "versions" | "content";
type Route = { page: Page; id?: string };
function readRoute(): Route {
  const [, a, b] = location.hash.split("/");
  if (a === "joueurs" && b) return { page: "player", id: decodeURIComponent(b) };
  if (a === "joueurs") return { page: "players" };
  if (a === "appareils" && b) return { page: "device", id: decodeURIComponent(b) };
  if (a === "appareils") return { page: "devices" };
  if (a === "parties") return { page: "games" };
  if (a === "journal") return { page: "journal" };
  const simple: Record<string, Page> = { moderation: "moderation", erreurs: "errors", visiteurs: "visitors", alertes: "alerts", versions: "versions", contenu: "content" };
  if (a && simple[a]) return { page: simple[a]! };
  return { page: "dashboard" };
}

const NAV = [
  { group: "Suivi" },
  { page: "dashboard", hash: "#/", label: "Tableau de bord", icon: LayoutDashboard },
  { page: "players", hash: "#/joueurs", label: "Joueurs", icon: Users },
  { page: "devices", hash: "#/appareils", label: "Appareils", icon: MonitorSmartphone },
  { page: "games", hash: "#/parties", label: "Parties", icon: Swords },
  { page: "visitors", hash: "#/visiteurs", label: "Visiteurs du site", icon: BarChart3 },
  { page: "errors", hash: "#/erreurs", label: "Erreurs", icon: AlertTriangle },
  { group: "Gestion" },
  { page: "moderation", hash: "#/moderation", label: "Modération", icon: ShieldAlert },
  { page: "content", hash: "#/contenu", label: "Contenu", icon: BookOpen },
  { page: "versions", hash: "#/versions", label: "Versions", icon: Rocket },
  { page: "alerts", hash: "#/alertes", label: "Alertes", icon: Bell },
  { page: "journal", hash: "#/journal", label: "Journal", icon: History },
] as const;
const TITLE: Record<Page, string> = {
  dashboard: "Tableau de bord",
  players: "Joueurs",
  player: "Fiche joueur",
  devices: "Appareils",
  device: "Appareil",
  games: "Parties",
  journal: "Journal",
  moderation: "Modération",
  errors: "Erreurs",
  visitors: "Visiteurs du site",
  alerts: "Alertes",
  versions: "Versions",
  content: "Contenu",
};
/** Where "Retour" goes when there is no earlier page in this tab */
const PARENT: Partial<Record<Page, string>> = { player: "#/joueurs", device: "#/appareils" };
for (const p of ["players", "devices", "games", "journal", "moderation", "errors", "visitors", "alerts", "versions", "content"] as Page[]) PARENT[p] = "#/";

export function AdminApp() {
  const [state, setState] = useState<"checking" | "in" | "out">("checking");
  const [route, setRoute] = useState<Route>(readRoute);
  const [searching, setSearching] = useState(false);
  const [counts, setCounts] = useState({ todo: 0, errors: 0 });
  const refreshCounts = useCallback(() => {
    api<{ reports: number; contact: number; errors24: number }>("hub/counts")
      .then((c) => setCounts({ todo: c.reports + c.contact, errors: c.errors24 }))
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (state !== "in") return;
    refreshCounts();
    const t = setInterval(refreshCounts, 60_000);
    return () => clearInterval(t);
  }, [state, refreshCounts]);
  // Pages visited in this tab: "Retour" goes back through them, else up a level
  const trail = useRef<string[]>([location.hash || "#/"]);
  const goingBack = useRef(false);

  useEffect(() => {
    onSignedOut(() => setState("out"));
    api("hub/search?q=")
      .then(() => setState("in"))
      .catch(() => setState((s) => (s === "checking" ? "out" : s)));
    const onHash = () => {
      if (!goingBack.current) trail.current.push(location.hash || "#/");
      goingBack.current = false;
      if (trail.current.length > 50) trail.current.splice(0, 10);
      setRoute(readRoute());
      window.scrollTo(0, 0);
    };
    addEventListener("hashchange", onHash);
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearching(true);
      }
    };
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("hashchange", onHash);
      removeEventListener("keydown", onKey);
    };
  }, []);

  if (state === "checking") return null;
  if (state === "out") return <SignIn onIn={() => setState("in")} />;

  const active = route.page === "player" ? "players" : route.page === "device" ? "devices" : route.page;
  return (
    <div className="min-h-screen md:grid md:grid-cols-[13rem_minmax(0,1fr)]">
      <aside className="md:sticky md:top-0 md:h-screen border-b md:border-b-0 md:border-r border-white/[0.08] bg-zinc-950/80 p-3 flex md:flex-col gap-1 overflow-x-auto">
        <a href="#/" className="flex items-center gap-2 px-2 py-2 mb-2 shrink-0">
          <LogoMark className="w-6 h-6" />
          <span className="font-display font-black tracking-tight">
            GAMBIT<span className="text-red-500">LAB</span>
          </span>
        </a>
        {NAV.map((n) =>
          "group" in n ? (
            <p key={n.group} className="hidden md:block px-3 pt-3 pb-1 text-[10px] uppercase tracking-widest text-zinc-600">
              {n.group}
            </p>
          ) : (
            <a
              key={n.page}
              href={n.hash}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm shrink-0 ${active === n.page ? "bg-white/[0.08] text-white font-semibold" : "text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]"}`}
            >
              <n.icon className="w-4 h-4" />
              {n.label}
              {n.page === "moderation" && counts.todo > 0 && <span className="ml-auto text-[10px] font-bold bg-red-600 text-white rounded-full px-1.5 py-0.5">{counts.todo}</span>}
              {n.page === "errors" && counts.errors > 0 && <span className="ml-auto text-[10px] text-amber-300 tabular-nums">{counts.errors}</span>}
            </a>
          ),
        )}
        <button type="button" onClick={() => setSearching(true)} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04] shrink-0">
          <Search className="w-4 h-4" />
          Chercher <kbd className="ml-auto text-[10px] text-zinc-500 border border-white/10 rounded px-1">Ctrl K</kbd>
        </button>
        <div className="md:mt-auto flex md:flex-col gap-1 shrink-0">
          <a href="/admin/classique" className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs text-zinc-500 hover:text-zinc-300">
            Ancien admin
          </a>
          <button
            type="button"
            onClick={() => api("logout", {}).finally(() => setState("out"))}
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]"
          >
            <LogOut className="w-4 h-4" />
            Se déconnecter
          </button>
        </div>
      </aside>
      <main className="p-4 md:p-6 min-w-0">
        <div className="flex items-center gap-3 mb-4">
          {PARENT[route.page] && (
            <button
              type="button"
              onClick={() => {
                trail.current.pop();
                const prev = trail.current.at(-1);
                goingBack.current = true;
                location.hash = prev && prev !== location.hash ? prev : PARENT[route.page]!;
              }}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/10 px-3 py-1.5 text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour
            </button>
          )}
          <h1 className="font-display text-2xl font-black uppercase tracking-tight">{TITLE[route.page]}</h1>
        </div>
        {route.page === "dashboard" && <Dashboard />}
        {route.page === "players" && <Players />}
        {route.page === "player" && route.id && <PlayerPage key={route.id} id={route.id} />}
        {route.page === "devices" && <Devices />}
        {route.page === "moderation" && <Moderation onChanged={refreshCounts} />}
        {route.page === "errors" && <Errors />}
        {route.page === "visitors" && <Visitors />}
        {route.page === "alerts" && <Alerts />}
        {route.page === "versions" && <Versions />}
        {route.page === "content" && <Content />}
        {route.page === "device" && route.id && <DevicePage key={route.id} client={route.id} />}
        {route.page === "games" && <Games />}
        {route.page === "journal" && <Journal />}
      </main>
      {searching && <SearchPalette onClose={() => setSearching(false)} />}
    </div>
  );
}

function SignIn({ onIn }: { onIn: () => void }) {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form
        className="w-full max-w-sm rounded-2xl bg-zinc-900 border border-white/10 p-6 space-y-3"
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            await api("login", { user, password });
            onIn();
          } catch (err) {
            setError((err as Error).message);
          }
        }}
      >
        <p className="flex items-center gap-2 font-display font-black text-lg">
          <LogoMark className="w-7 h-7" />
          GAMBIT<span className="text-red-500 -ml-2">LAB</span>
          <span className="text-zinc-500 font-sans font-medium text-sm ml-1">admin</span>
        </p>
        <input className={FIELD} autoComplete="username" placeholder="Identifiant" value={user} onChange={(e) => (setUser(e.target.value), setError(""))} />
        <input className={FIELD} type="password" autoComplete="current-password" placeholder="Mot de passe" value={password} onChange={(e) => (setPassword(e.target.value), setError(""))} />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button type="submit" className="w-full rounded-lg bg-red-600 hover:bg-red-500 text-white font-semibold py-2">
          Se connecter
        </button>
      </form>
    </div>
  );
}

interface FoundDevice {
  client: string;
  name: string | null;
  version: string | null;
  lastSeen: number;
  account: { id: string; name: string; tag: string } | null;
}
interface Found {
  id: string;
  name: string;
  tag: string;
  avatar: string;
  color: string;
  photo_v: number;
}

/** Ctrl K: a player by pseudo, pseudo#number, sign-in name or id; Enter opens the first */
function SearchPalette({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const [found, setFound] = useState<Found[]>([]);
  const [devices, setDevices] = useState<FoundDevice[]>([]);
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => input.current?.focus(), []);
  useEffect(() => {
    const t = setTimeout(() => {
      api<{ users: Found[]; devices: FoundDevice[] }>(`hub/search?q=${encodeURIComponent(q)}`)
        .then((r) => (setFound(r.users), setDevices(r.devices ?? []), setSel(0)))
        .catch(() => {});
    }, 150);
    return () => clearTimeout(t);
  }, [q]);
  const open = useCallback(
    (f: Found | undefined) => {
      if (!f) return;
      location.hash = `#/joueurs/${f.id}`;
      onClose();
    },
    [onClose],
  );
  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="mt-[12vh] w-full max-w-lg rounded-2xl bg-zinc-900 border border-white/10 shadow-2xl overflow-hidden">
        <label className="flex items-center gap-2 px-4 border-b border-white/10">
          <Search className="w-4 h-4 text-zinc-500" />
          <input
            ref={input}
            className="flex-1 bg-transparent py-3 text-sm focus:outline-none"
            placeholder="Pseudo, pseudo#numéro, login, nom dans l'app, adresse IP…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              if (e.key === "ArrowDown") setSel((s) => Math.min(found.length - 1, s + 1));
              if (e.key === "ArrowUp") setSel((s) => Math.max(0, s - 1));
              if (e.key === "Enter") open(found[sel]);
            }}
          />
        </label>
        <ul className="max-h-80 overflow-y-auto py-1">
          {found.map((f, i) => (
            <li key={f.id}>
              <button type="button" onMouseEnter={() => setSel(i)} onClick={() => open(f)} className={`w-full text-left px-4 py-2 ${i === sel ? "bg-white/[0.07]" : ""}`}>
                <PlayerChip u={f} size="w-7 h-7" />
              </button>
            </li>
          ))}
          {devices.length > 0 && <li className="px-4 pt-2 pb-1 text-[11px] uppercase tracking-wide text-zinc-500">Appareils</li>}
          {devices.map((d) => (
            <li key={d.client}>
              <button type="button" onClick={() => ((location.hash = `#/appareils/${d.client}`), onClose())} className="w-full text-left px-4 py-2 hover:bg-white/[0.07] text-sm">
                {d.name || "sans nom"} <span className="text-zinc-500">· {d.version ?? "?"} · {d.account ? `${d.account.name}#${d.account.tag}` : "sans compte"}</span>
              </button>
            </li>
          ))}
          {q && !found.length && !devices.length && <li className="px-4 py-3 text-sm text-zinc-500">Personne.</li>}
        </ul>
      </div>
    </div>
  );
}
