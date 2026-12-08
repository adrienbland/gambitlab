// Every value below can come from a stranger: text is only ever set with textContent.
const $ = (id) => document.getElementById(id);
const KIND = { http: "Requête", room_create: "Salle créée", room_join: "Salle rejointe", game_start: "Début de partie", game_end: "Fin de partie", rejected: "Refusé", disconnect: "Déconnexion", release: "Version", blocked: "Blocage", unblocked: "Déblocage", admin_login: "Connexion admin", admin_login_failed: "Échec admin", engine_failure: "Moteur bloqué", message_report: "Message signalé", admin_photo_removed: "Photo supprimée" };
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

const post = (path, body) =>
  api(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
/** Adds a cell holding a button; its click never triggers the row's own. */
const action = (tr, label, run) => {
  const td = el("td");
  const b = el("button", label);
  b.className = "ghost";
  b.addEventListener("click", async (e) => {
    e.stopPropagation();
    try {
      await run();
      await refresh();
    } catch (err) {
      window.alert(err.message);
    }
  });
  td.append(b);
  tr.append(td);
  return tr;
};

// -------------------------------------------------------------------- Releases
const WHAT = { build: "Construction", buildtest: "Construction et mise en test", stop: "Arrêt", test: "Mise en test", prod: "Passage en production", rollback: "Retour en arrière" };
let rel = null;
async function refreshReleases() {
  const { available, status } = await api("releases");
  $("releases").hidden = !available;
  if (!available) return;
  rel = status;
  const alive = status && Date.now() - status.at < 60_000;
  const tile = (value, label) => {
    const d = el("div");
    d.className = "tile";
    d.append(el("b", value ?? "–"), el("span", label));
    return d;
  };
  $("versTiles").replaceChildren(
    tile(status?.prod, "en production"),
    tile(status?.test, "en test"),
    tile(status?.published, "app téléchargeable"),
    tile(status?.head ? status.head.version : null, status?.head && !status.head.clean ? "code actuel (non commité)" : "code actuel"),
    tile(status?.previous, "version précédente"),
  );
  const head = status?.head?.version;
  const busy = !alive || status.job?.running;
  $("relBuild").disabled = busy || !head || !status.head.clean || Boolean(status.releases[head]);
  $("relBuildTest").disabled = $("relBuild").disabled;
  // Only a build can be cut: the test and production steps always run to their end
  $("relStop").disabled = !alive || !status.job?.running || !["build", "buildtest"].includes(status.job.action) || status.job.log?.some((l) => l.includes("Arrêt demandé") || l.includes("Mise en test"));
  $("relTest").disabled = busy || !head || !status.releases[head] || status.test === head;
  $("relProd").disabled =
    busy || !status.test || !status.releases[status.test] || (status.test === status.prod && status.published === status.test);
  $("relBack").disabled = busy || !status.previous;
  // Why each greyed button is greyed: a disabled button otherwise does nothing, silently
  const why = {
    relBuild: !alive
      ? "le programme de publication ne répond pas"
      : status.job?.running
        ? "une opération est en cours"
        : !head
          ? "version du code inconnue"
          : !status.head.clean
            ? "le code a des changements non commités : commite-les d'abord"
            : status.releases[head]
              ? `la ${head} est déjà construite : change le numéro de version pour en construire une nouvelle`
              : "",
    relTest: busy ? "" : !status.releases[head] ? `la ${head} n'est pas encore construite` : status.test === head ? `la ${head} est déjà en test` : "",
    relProd: busy ? "" : !status.test ? "aucune version en test" : status.test === status.prod && status.published === status.test ? `la ${status.test} est déjà en production` : "",
  };
  const label = { relBuild: "Construire", relTest: "Mettre en test", relProd: "Passer en production" };
  for (const [id, reason] of Object.entries(why)) $(id).title = $(id).disabled && reason ? reason : "";
  const lines = Object.entries(why).filter(([id, r]) => $(id).disabled && r);
  $("relWhy").hidden = !lines.length;
  $("relWhy").replaceChildren(...lines.map(([id, r]) => el("li", `${label[id]} : ${r}.`)));
  const job = status?.job;
  $("relInfo").textContent = !alive
    ? "Le programme de publication ne répond pas sur le serveur."
    : job
      ? `${WHAT[job.action] ?? job.action} de ${job.version} : ${job.running ? "en cours" : job.error ? "échec, " + job.error : "terminé"}.${status.test ? ` Serveur de test : ${status.testUrl}` : ""}`
      : "Aucune opération pour l'instant.";
  $("relLog").hidden = !job?.log?.length;
  $("relLog").textContent = job?.log?.join("\n") ?? "";
}
async function askRelease(action, version, text) {
  let password;
  if (text) {
    $("confirmTitle").textContent = `${WHAT[action]} de ${version}`;
    $("confirmText").textContent = text;
    $("confirmPassword").value = "";
    $("confirm").showModal();
    const answer = await new Promise((done) => $("confirm").addEventListener("close", () => done($("confirm").returnValue), { once: true }));
    password = $("confirmPassword").value;
    $("confirmPassword").value = "";
    $("confirm").returnValue = "";
    if (answer !== "ok") return;
  }
  try {
    await post("releases", { action, version, password });
    $("relInfo").textContent = "Demande envoyée...";
  } catch (err) {
    window.alert(err.message);
  }
}

async function refresh() {
  await refreshReleases();
  const query = new URLSearchParams({ kind: $("kind").value, client, problems: $("problems").checked ? "1" : "" });
  const [o, players, events, blocks, messages, photos, titles] = await Promise.all([api("overview"), api("players"), api(`events?${query}`), api("blocks"), api("messages"), api("photos"), api("titles")]);
  renderTitles(titles);
  const blocked = new Set(blocks.map((b) => b.client));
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
      const tr = row([p.name ?? "Anonyme", p.client.slice(0, 8), p.version, when(p.firstSeen), when(p.lastSeen), p.requests, p.errors, p.games, (p.ips ?? []).join(", ") || "masquée"]);
      tr.dataset.client = p.client;
      tr.addEventListener("click", () => {
        client = p.client;
        $("clear").hidden = false;
        void refresh();
        $("events").closest("table").scrollIntoView({ behavior: "smooth" });
      });
      if (blocked.has(p.client)) tr.append(el("td", "Bloqué"));
      else
        action(tr, "Bloquer", async () => {
          const reason = window.prompt(`Bloquer ${p.name ?? "ce joueur"} ? Raison (facultative) :`, "");
          if (reason !== null) await post("blocks", { client: p.client, reason });
        });
      return tr;
    }),
    10,
    "Aucun joueur pour l'instant.",
  );
  fill(
    "blocks",
    blocks.map((b) =>
      action(
        row([b.name ?? "Anonyme", b.client.slice(0, 8), b.ips.join(", ") || "aucune (masquée)", b.reason, when(b.at)]),
        "Débloquer",
        () => post("blocks/remove", { id: b.id }),
      ),
    ),
    6,
    "Personne n'est bloqué.",
  );
  fill(
    "photos",
    photos.map((p) => {
      const tr = action(row(["", p.name]), "Supprimer", async () => {
        if (window.confirm(`Supprimer la photo de ${p.name} ? Son avatar redevient une icône.`)) await post("photos/remove", { id: p.id });
      });
      const img = el("img");
      img.src = p.photo;
      img.alt = p.name;
      img.width = img.height = 40;
      img.style.borderRadius = "8px";
      tr.firstChild.append(img);
      return tr;
    }),
    3,
    "Aucune photo.",
  );
  fill(
    "messages",
    messages.map((m) =>
      action(row([when(m.at), m.reply, m.text]), "Supprimer", async () => {
        if (window.confirm("Supprimer ce message ?")) await post("messages/remove", { id: m.id });
      }),
    ),
    4,
    "Aucun message.",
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
      if (e.kind === "rejected" || e.kind === "admin_login_failed" || e.kind === "engine_failure" || e.kind === "message_report" || e.status >= 400) tr.className = "bad";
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
    // During a release the server restarts for a few seconds: keep trying, the session survives it
    timer = setInterval(
      () => refresh().catch(() => ($("updated").textContent = "Le serveur ne répond pas (redémarrage en cours ?), nouvel essai dans 5 s..."),),
      5000,
    );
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
$("relBuild").addEventListener("click", () => askRelease("build", rel.head.version));
$("relBuildTest").addEventListener("click", () => askRelease("buildtest", rel.head.version));
$("relStop").addEventListener("click", () => {
  if (rel.job?.running && window.confirm(`Arrêter la construction de ${rel.job.version} ? La compilation GitHub est annulée aussi.`)) void askRelease("stop", rel.job.version);
});
$("relTest").addEventListener("click", () => askRelease("test", rel.head.version));
$("relProd").addEventListener("click", () => askRelease("prod", rel.test, "Tout le monde recevra cette version : le serveur, le site et la mise à jour de l'app."));
$("relBack").addEventListener("click", () => askRelease("rollback", rel.previous, "Le serveur et le site reprennent la version d'avant. Les apps déjà mises à jour ne redescendent pas."));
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

// ------------------------------------------------------------------ Titles given by hand
const RARITY = { mythique: "Mythique", legendaire: "Légendaire", epique: "Épique", rare: "Rare", commun: "Commun" };
let titleLabels = {};
function renderTitles({ titles, grants }) {
  titleLabels = Object.fromEntries(titles.map((t) => [t.id, `${t.label} (${RARITY[t.rarity]})`]));
  const select = $("titleId");
  if (!select.options.length) {
    // Titles meant to be given first, then every other one (to reward someone by hand)
    for (const t of [...titles.filter((t) => t.grant), ...titles.filter((t) => !t.grant)]) {
      const o = document.createElement("option");
      o.value = t.id;
      o.textContent = `${t.grant ? "★ " : ""}${titleLabels[t.id]}`;
      select.append(o);
    }
  }
  fill(
    "titleGrants",
    grants.map((g) =>
      action(row([g.name, titleLabels[g.titleId] ?? g.titleId, when(g.at)]), "Retirer", async () => {
        if (window.confirm(`Retirer le titre « ${titleLabels[g.titleId] ?? g.titleId} » à ${g.name} ?`)) await post("titles/revoke", { userId: g.userId, titleId: g.titleId });
      }),
    ),
    4,
    "Aucun titre donné pour l'instant.",
  );
}
$("titleForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    await post("titles/grant", { who: $("titleWho").value, titleId: $("titleId").value });
    $("titleInfo").textContent = "Titre donné.";
    $("titleWho").value = "";
    void refresh();
  } catch (err) {
    $("titleInfo").textContent = err.message;
  }
});
