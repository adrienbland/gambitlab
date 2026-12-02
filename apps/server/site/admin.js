// Every value below can come from a stranger: text is only ever set with textContent.
const $ = (id) => document.getElementById(id);
const KIND = { http: "Requête", room_create: "Salle créée", room_join: "Salle rejointe", game_start: "Début de partie", game_end: "Fin de partie", rejected: "Refusé", disconnect: "Déconnexion", admin_login: "Connexion admin", admin_login_failed: "Échec admin" };
const STATUS = { waiting: "En attente", active: "En cours", finished: "Terminée" };
const when = (t) => new Date(t).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "medium" });
const hour = (t) => new Date(t).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
let client = "";
let timer = 0;

const el = (tag, text) => {
  const e = document.createElement(tag);
  if (text !== undefined) e.textContent = text;
  return e;
};
const row = (cells) => {
  const tr = el("tr");
  for (const c of cells) tr.append(el("td", c === undefined || c === null || c === "" ? "–" : String(c)));
  return tr;
};
const fill = (id, rows, span, empty) => {
  if (rows.length === 0) {
    const td = el("td", empty);
    td.colSpan = span;
    const tr = el("tr");
    tr.append(td);
    rows = [tr];
  }
  $(id).replaceChildren(...rows);
};
async function api(path, init) {
  const res = await fetch(`/admin/api/${path}`, init);
  if (res.status === 401 && path !== "login") showLogin();
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error ?? `Erreur ${res.status}`);
  return res.json();
}

function showLogin() {
  clearInterval(timer);
  $("app").hidden = true;
  $("login").hidden = false;
}

function drawBars(hours) {
  const max = Math.max(1, ...hours.map((h) => h.requests));
  $("axisStart").textContent = hour(hours[0].t);
  $("bars").replaceChildren(
    ...hours.map((h) => {
      const slot = el("div");
      const bar = el("i");
      bar.style.height = h.requests ? `${Math.max(2, (h.requests / max) * 100)}%` : "0";
      const text = `${hour(h.t)} : ${h.requests} requête(s), ${h.problems} problème(s)`;
      slot.tabIndex = 0;
      slot.setAttribute("aria-label", text);
      const show = () => ($("tip").textContent = text);
      slot.addEventListener("mouseenter", show);
      slot.addEventListener("focus", show);
      slot.append(bar);
      return slot;
    }),
  );
}

async function refresh() {
  const query = new URLSearchParams({ kind: $("kind").value, client, problems: $("problems").checked ? "1" : "" });
  const [o, players, events] = await Promise.all([api("overview"), api("players"), api(`events?${query}`)]);
  $("login").hidden = true;
  $("app").hidden = false;
  $("updated").textContent = `Actualisé à ${new Date().toLocaleTimeString("fr-FR")}`;
  $("alerts").replaceChildren(
    ...o.alerts.map((a) => {
      const d = el("div", `⚠ ${a}`);
      d.className = "alert";
      return d;
    }),
  );
  const tiles = [
    [o.online, "en ligne"],
    [o.rooms.filter((r) => r.status === "active").length, "parties en cours"],
    [o.players, "joueurs connus"],
    [o.newcomers, "nouveaux en 24 h"],
    [o.requests24h, "requêtes en 24 h"],
    [o.problems24h, "problèmes en 24 h"],
    [`${Math.floor(o.system.uptime / 3600)} h`, "depuis le démarrage"],
    [`${o.system.memoryMb} Mo`, "mémoire du serveur"],
    [`${o.system.load.toFixed(1)} / ${o.system.cpus}`, "charge processeur"],
    [o.system.engineOk ? "OK" : "Absent", "Stockfish"],
    [o.system.aiOk ? "OK" : "Absent", "coach IA"],
  ];
  $("tiles").replaceChildren(
    ...tiles.map(([v, label]) => {
      const d = el("div");
      d.className = "tile";
      d.append(el("b", String(v)), el("span", label));
      return d;
    }),
  );
  drawBars(o.perHour);
  fill("rooms", o.rooms.map((r) => row([r.code, r.white, r.black, STATUS[r.status] ?? r.status, r.moves, r.connected])), 6, "Aucune salle.");
  fill(
    "players",
    players.map((p) => {
      const tr = row([p.name ?? "Anonyme", p.client.slice(0, 8), p.version, when(p.firstSeen), when(p.lastSeen), p.requests, p.errors, p.games]);
      tr.dataset.client = p.client;
      tr.addEventListener("click", () => {
        client = p.client;
        $("clear").hidden = false;
        void refresh();
        $("events").closest("table").scrollIntoView({ behavior: "smooth" });
      });
      return tr;
    }),
    8,
    "Aucun joueur pour l'instant.",
  );
  fill("routes", o.routes.map((r) => row([r.route, r.count, r.errors, `${r.avgMs} ms`])), 4, "Aucun appel.");
  fill(
    "events",
    events.map((e) => {
      const tr = row([
        when(e.t),
        KIND[e.kind] ?? e.kind,
        e.name ?? (e.client ? e.client.slice(0, 8) : ""),
        e.route ? `${e.method} ${e.route}` : e.detail,
        e.status ? `${e.status} (${e.ms} ms)` : "",
      ]);
      if (e.kind === "rejected" || e.kind === "admin_login_failed" || e.status >= 400) tr.className = "bad";
      return tr;
    }),
    5,
    "Aucun événement.",
  );
  $("retention").textContent = `Le journal est conservé ${o.retentionDays} jours. Cette page montre les événements récents.`;
}

const start = async () => {
  try {
    await refresh();
    clearInterval(timer);
    timer = setInterval(() => refresh().catch(() => {}), 5000);
  } catch {
    // showLogin already ran on 401
  }
};

$("login").addEventListener("submit", async (e) => {
  e.preventDefault();
  $("loginError").textContent = "";
  try {
    await api("login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user: $("user").value, password: $("password").value }),
    });
    $("password").value = "";
    await start();
  } catch (err) {
    $("loginError").textContent = err.message;
  }
});
$("logout").addEventListener("click", async () => {
  await api("logout", { method: "POST" }).catch(() => {});
  showLogin();
});
$("kind").addEventListener("change", () => void refresh());
$("problems").addEventListener("change", () => void refresh());
$("clear").addEventListener("click", () => {
  client = "";
  $("clear").hidden = true;
  void refresh();
});
void start();
