import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { FastifyInstance, FastifyReply } from "fastify";
import { RETENTION_DAYS } from "./monitor.js";
import { SYNC_KEEP_DAYS } from "./sync.js";

interface Manifest {
  version: string;
  notes: string;
  pub_date: string;
  platforms: Record<string, { signature: string; url: string; size?: number; sha256?: string }>;
  source?: string;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const date = (iso: string) => new Date(iso).toLocaleDateString("fr-FR", { dateStyle: "long" });

/** Publisher details come from .env: they are personal data, never committed. */
const legal = () => ({
  publisher: process.env.SITE_PUBLISHER?.trim() || null,
  contact: process.env.SITE_CONTACT?.trim() || null,
  host: process.env.SITE_HOST?.trim() || null,
});

const contactLink = (contact: string | null) =>
  `<a href="/contact">formulaire de contact</a>${contact ? `, ${esc(contact)}` : ""}`;

const missing = '<em class="todo">À compléter par l\'éditeur avant la mise en ligne publique</em>';

function layout(title: string, body: string): string {
  return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="GambitLab, studio d'échecs gratuit pour Windows et Linux.">
<link rel="icon" type="image/svg+xml" href="/site/icon.svg"><link rel="icon" type="image/png" href="/site/icon.png"><link rel="stylesheet" href="/site/style.css"></head>
<body><header class="top"><a class="brand" href="/"><img src="/site/icon.svg" alt="" width="32" height="32">GambitLab</a>
<nav><a href="/nouveautes">Nouveautés</a><a href="/aide">Aide</a><a class="btn top-dl" href="/#telecharger" data-download-top>Télécharger</a>
<a class="account-btn" href="/compte" data-account title="Se connecter ou créer un compte" aria-label="Se connecter ou créer un compte"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg><span data-initial></span></a></nav></header>
<main>${body}</main>
<footer><a href="/mentions-legales">Mentions légales</a><a href="/confidentialite">Confidentialité</a>
<a href="/conditions">Conditions</a><a href="/contact">Contact</a><a href="/licences">Licences</a><a href="/signature-du-code">Signature du code</a></footer>
<script type="module" src="/site/account.js"></script></body></html>`;
}

/** Minimal Markdown for CHANGELOG.md: headings, lists and paragraphs. */
export function renderChangelog(md: string): string {
  const out: string[] = [];
  let list = false;
  const close = () => {
    if (list) out.push("</ul>");
    list = false;
  };
  const start = md.indexOf("\n## ");
  for (const line of (start === -1 ? md : md.slice(start)).split("\n")) {
    const h = /^(##|###) (.+)$/.exec(line);
    if (h) {
      close();
      out.push(h[1] === "##" ? `<h2>${esc(h[2]!.replace(/[[\]]/g, ""))}</h2>` : `<h3>${esc(h[2]!)}</h3>`);
    } else if (line.trimStart().startsWith("- ")) {
      if (!list) out.push("<ul>");
      list = true;
      out.push(`<li>${esc(line.trimStart().slice(2))}</li>`);
    } else if (line.trim()) {
      close();
      out.push(`<p>${esc(line)}</p>`);
    }
  }
  close();
  return out.join("\n");
}

export function registerSiteRoutes(
  app: FastifyInstance,
  { test, updatesDir, siteDir, webDir, changelog }: { test: boolean; updatesDir: string; siteDir: string; webDir: string; changelog: string },
): { page: (reply: FastifyReply, title: string, body: string) => FastifyReply } {
  const readManifest = (dir = updatesDir): Manifest | null => {
    try {
      return JSON.parse(fs.readFileSync(path.join(dir, "latest.json"), "utf8")) as Manifest;
    } catch {
      return null;
    }
  };
  const html = (reply: FastifyReply, title: string, body: string) =>
    reply
      .type("text/html; charset=utf-8")
      .header("Cache-Control", "no-cache")
      .send(versioned(layout(test ? `TEST, ${title}` : title, test ? `<p class="ribbon">Environnement de test</p>${body}` : body)));

  // Production, and the versions being tested
  // The test server only holds the versions being tested: same answer at both addresses
  for (const [prefix, dir] of [
    ["/updates", updatesDir],
    ["/updates/beta", test ? updatesDir : path.join(updatesDir, "beta")],
  ] as const) {
    app.get(`${prefix}/latest.json`, async (request, reply) => {
      const manifest = readManifest(dir);
      if (!manifest) return reply.status(404).send({ error: "Aucune version publiée." });
      // Downloads go through the address that answered (old domain, Tailscale...)
      const proto = request.headers["x-forwarded-proto"] === "https" ? "https" : request.protocol;
      const here = `${proto}://${request.host}`;
      const local = (url: string) => url.replace(/^https?:\/\/[^/]+(?=\/updates\/)/, here);
      const platforms = Object.fromEntries(
        Object.entries(manifest.platforms).map(([k, p]) => [k, { ...p, url: local(p.url) }]),
      );
      return reply
        .header("Cache-Control", "no-cache")
        .send({ ...manifest, platforms, source: manifest.source && local(manifest.source) });
    });

    app.get<{ Params: { name: string } }>(`${prefix}/files/:name`, async (request, reply) => {
      const { name } = request.params;
      const file = path.join(dir, "files", name);
      // Plain installer names only: no separators, no dotfiles
      if (!/^[A-Za-z0-9][A-Za-z0-9._-]*\.(exe|AppImage|tar\.gz)$/.test(name) || !fs.existsSync(file)) {
        return reply.status(404).send({ error: "Fichier introuvable." });
      }
      return reply
        .header("Content-Type", "application/octet-stream")
        .header("Content-Length", fs.statSync(file).size)
        .header("Content-Disposition", `attachment; filename="${name}"`)
        .send(fs.createReadStream(file));
    });
  }

  // One version for all the assets: any change gives every URL a new name
  const hash = createHash("sha256");
  for (const f of fs.readdirSync(siteDir, { recursive: true }).map(String).sort()) {
    const full = path.join(siteDir, f);
    if (fs.statSync(full).isFile()) hash.update(f).update(fs.readFileSync(full));
  }
  const assetVersion = hash.digest("hex").slice(0, 12);
  const versioned = (text: string) =>
    text.replace(/((?:\/site\/|\.\/)[a-z0-9/-]+\.(?:css|js|png|webp|woff2))(?=["')])/g, `$1?v=${assetVersion}`);
  const readAsset = (name: string): Buffer | string =>
    /\.(css|js)$/.test(name)
      ? versioned(fs.readFileSync(path.join(siteDir, name), "utf8"))
      : fs.readFileSync(path.join(siteDir, name));

  // The app itself, for phones and tablets
  const WEB_TYPES: Record<string, string> = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".png": "image/png",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".woff2": "font/woff2",
    ".webmanifest": "application/manifest+json",
  };
  const webFile = (name: string, reply: FastifyReply) => {
    const type = WEB_TYPES[path.extname(name)];
    const file = path.join(webDir, name);
    if (!type || !/^((assets|tuto)\/|pieces\/[a-z]+\/)?[A-Za-z0-9_.-]+$/.test(name) || name.includes("..") || !fs.existsSync(file)) {
      return reply.status(404).send({ error: "Introuvable." });
    }
    return reply
      .type(type)
      .header("Cache-Control", name.startsWith("assets/") ? "public, max-age=31536000, immutable" : "no-cache")
      .header(
        "Content-Security-Policy",
        "default-src 'self'; script-src 'self'; img-src 'self' data: blob: https:; style-src 'self' 'unsafe-inline'; " +
          // https: for a player's own AI key, localhost for their own Ollama
          "connect-src 'self' https: wss: http://localhost:* http://127.0.0.1:*; frame-ancestors 'none'; base-uri 'none'",
      )
      .send(fs.readFileSync(file));
  };
  app.get("/app", async (request, reply) => {
    const query = request.url.split("?")[1];
    return reply.redirect(query ? `/app/?${query}` : "/app/");
  });
  app.get("/app/", async (_request, reply) => webFile("index.html", reply));
  app.get<{ Params: { "*": string } }>("/app/*", async (request, reply) => webFile(request.params["*"], reply));

  const ASSET_TYPES: Record<string, string> = {
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".png": "image/png",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".woff2": "font/woff2",
  };
  app.get<{ Params: { "*": string } }>("/site/*", async (request, reply) => {
    const name = request.params["*"];
    const type = ASSET_TYPES[path.extname(name)];
    if (!type || name === "admin.js" || !/^((img|pieces|fonts)\/)?[a-z0-9-]+\.[a-z0-9]+$/.test(name) || !fs.existsSync(path.join(siteDir, name))) {
      return reply.status(404).send({ error: "Introuvable." });
    }
    return reply
      .type(type)
      // A page must never run with the style or script of another version
      .header(
        "Cache-Control",
        (request.query as { v?: string }).v === assetVersion ? "public, max-age=31536000, immutable" : "no-cache",
      )
      .send(readAsset(name));
  });

  // For search engines: what to index, and the list of public pages
  const SITE_URL = "https://gambitlab.fr";
  const PUBLIC_PAGES = ["/", "/aide", "/nouveautes", "/contact", "/confidentialite", "/mentions-legales", "/conditions", "/licences", "/signature-du-code"];
  app.get("/robots.txt", async (_request, reply) =>
    reply
      .type("text/plain; charset=utf-8")
      .header("Cache-Control", "public, max-age=86400")
      .send(test ? "User-agent: *\nDisallow: /\n" : `User-agent: *\nDisallow: /admin\nDisallow: /api/\nDisallow: /ancien\n\nSitemap: ${SITE_URL}/sitemap.xml\n`),
  );
  app.get("/sitemap.xml", async (_request, reply) =>
    reply
      .type("application/xml; charset=utf-8")
      .header("Cache-Control", "public, max-age=86400")
      .send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PUBLIC_PAGES.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join("\n")}\n</urlset>\n`),
  );

  // The home page (the redesign, 0.7.43); /v2 was its address while it was a prototype
  app.get("/", async (_request, reply) =>
    reply
      .type("text/html; charset=utf-8")
      .header("Cache-Control", "no-cache")
      .send(versioned(fs.readFileSync(path.join(siteDir, "v2.html"), "utf8"))),
  );
  app.get("/v2", async (_request, reply) => reply.redirect("/", 301));

  // The former home page, kept for a while at its own address (not indexed)
  app.get("/ancien", async (_request, reply) => {
    reply.header("X-Robots-Tag", "noindex");
    const m = readManifest();
    const card = (platform: string, label: string, hint: string) => {
      const p = m?.platforms[platform];
      if (!p) return `<div class="dl off"><strong>${label}</strong><span>Bientôt disponible</span></div>`;
      const size = p.size ? `${Math.round(p.size / 1048576)} Mo` : "";
      return `<div class="dl" data-platform="${platform.split("-")[0]}"><a class="btn" href="${esc(new URL(p.url).pathname)}">Télécharger pour ${label}</a>
<span>${[hint, size].filter(Boolean).join(" · ")}</span>
${p.sha256 ? `<details><summary>Empreinte SHA-256</summary><code>${esc(p.sha256)}</code></details>` : ""}</div>`;
    };
    const available = Boolean(m && Object.keys(m.platforms).length);
    return html(
      reply,
      "GambitLab, studio d'échecs gratuit",
      `<section class="hero"><div class="hero-text"><p class="eyebrow">Studio d'échecs, sur ordinateur et téléphone</p>
<h1>Comprends enfin <em>pourquoi</em> tu perds.</h1>
<p class="lead">Joue contre des bots qui ont du caractère, défie tes amis, puis laisse GambitLab t'expliquer chaque coup en français. Gratuit et sans publicité.</p>
<div class="cta"><a class="btn" href="#telecharger" data-download>${available ? "Télécharger" : "Bientôt disponible"}</a><a class="btn ghost" href="/app/">Jouer dans le navigateur</a></div></div>
<div class="stage"><div class="tilt"><div class="evalbar" aria-hidden="true"><i id="heroEval"></i></div><div class="board" id="heroBoard" role="img" aria-label="Partie jouée par Paul Morphy à Paris en 1858, rejouée coup par coup"></div></div>
<div class="caption"><div><strong id="heroMove">Morphy, Paris, 1858</strong><span id="heroWords">position équilibrée</span></div><button id="heroToggle" class="icon" aria-label="Mettre en pause">Pause</button></div></div></section>

<section class="translate reveal"><h2>Fini le charabia.</h2><p class="lead">Les autres te montrent des lettres. Ici, on te parle.</p>
<div class="versus"><div class="plain"><span>Ailleurs</span><code id="sanText">16. Qb8+ Nxb8 17. Rd8#</code></div><div class="arrow" aria-hidden="true">→</div>
<div class="human"><span>Dans GambitLab</span><p id="humanText">La dame b3 va en b8 avec échec</p></div></div></section>

<section class="split reveal" id="styles"><div><h2>Sept adversaires, une seule position.</h2>
<p class="lead">Même force, 1600 Elo. Choisis un tempérament et regarde ce qu'il joue le plus souvent.</p>
<div class="chips" id="styleChips" role="group" aria-label="Styles de bots"></div><p class="result" id="styleMove" aria-live="polite"></p></div>
<div class="board" id="styleBoard" role="img" aria-label="Position où chaque style de bot choisit son coup"></div></section>

<section class="split flip reveal" id="demo"><div><p class="eyebrow">À toi de jouer</p><h2>Mat en deux coups.</h2>
<p class="lead">Les Blancs jouent. Morphy a trouvé, et toi ? Clique une pièce, puis sa case d'arrivée.</p>
<p class="result" id="puzzleText" aria-live="polite">Indice : le plus beau coup coûte cher.</p>
<div class="cta"><button class="btn ghost" id="puzzleHint">Un indice</button><button class="btn ghost" id="puzzleReset">Recommencer</button></div></div>
<div class="board play" id="puzzleBoard"></div></section>

<section class="reveal"><h2>Tout ce qu'il te faut.</h2><div class="bento">
<article class="wide"><h3>Un bilan qui raconte ta partie</h3><p>La courbe, la précision, le moment où tout bascule, et le coup qu'il fallait voir.</p><img src="/site/img/bilan.webp" alt="Bilan de partie avec les flèches du coup joué et du meilleur coup" loading="lazy"></article>
<article><h3>Un coach qui vérifie</h3><p>Il s'appuie sur des faits calculés, et ses réponses sont contrôlées avant de t'être montrées.</p></article>
<article><h3>Tes amis en un lien</h3><p>Crée une salle, envoie le lien, joue. Pendules, revanche et profils compris.</p></article>
<article><h3>Tes parties Chess.com</h3><p>Ton pseudo suffit pour importer et analyser tes dernières parties.</p></article>
<article><h3>Même sans réseau</h3><p>Bots, analyses et historique vivent sur ton ordinateur.</p></article>
<article class="full"><div><h3>Un adversaire qui te répond</h3><p>De 400 à 3000 Elo, avec indices, reprise de coup et questions au coach pendant la partie.</p></div><img src="/site/img/match.webp" alt="Partie contre un bot dans GambitLab" loading="lazy"></article></div></section>

<section class="account-teaser reveal"><div><h2>Joue avec tes amis.</h2>
<p class="lead">Un compte GambitLab gratuit et sans mot de passe : le coach IA, les problèmes du jour, tes salles, tes amis, la discussion et les invitations en un clic. Les bots, eux, sont ouverts à tous.</p></div>
<a class="btn" href="/compte">Créer mon compte</a></section>

<section class="promise reveal"><p>Tes parties t'appartiennent.</p><span>Sur tes appareils, ou synchronisées et chiffrées si tu le choisis. Pas de publicité, pas de revente. <a href="/confidentialite">Ce que le serveur voit exactement</a></span></section>

<section id="telecharger" class="download reveal"><h2>${available ? "À toi de jouer." : "Bientôt entre tes mains."}</h2>
<p class="lead">${m ? `Version ${esc(m.version)}, publiée le ${date(m.pub_date)}.` : "La première version publique arrive."}</p>
<div class="grid">${card("windows-x86_64", "Windows", "Windows 10 ou 11, 64 bits")}${card("linux-x86_64", "Linux", "AppImage, 64 bits")}</div>
<p class="lead">iPhone, iPad ou Android ? <a href="/app/">Ouvre la version web</a>, puis ajoute-la à ton écran d'accueil.</p>
<p class="muted">Signature du code de l'installeur Windows : gratuite, fournie par <a href="https://signpath.io">SignPath.io</a>, certificat de <a href="https://signpath.org">SignPath Foundation</a> (en cours de mise en place). <a href="/signature-du-code">En savoir plus</a></p>
<p class="muted">Les mises à jour suivantes arrivent dans l'app. <a href="/aide">Aide à l'installation</a> · <a href="/nouveautes">Notes de version</a></p>
${m ? `<details class="notes"><summary>Nouveautés de la version ${esc(m.version)}</summary><pre>${esc(m.notes)}</pre></details>` : ""}</section>
<script type="module" src="/site/home.js"></script>`,
    );
  });

  app.get("/nouveautes", async (_request, reply) =>
    html(reply, "Nouveautés de GambitLab", `<h1>Nouveautés</h1>${renderChangelog(fs.readFileSync(changelog, "utf8"))}`),
  );

  app.get("/aide", async (_request, reply) =>
    html(
      reply,
      "Aide GambitLab",
      `<h1>Aide</h1>
<h2>Installer sous Windows</h2><p>Lance le fichier téléchargé. Windows peut afficher « Windows a protégé votre ordinateur » : l'app n'a pas de certificat payant d'éditeur. Compare l'empreinte SHA-256 de la page de téléchargement, puis choisis « Informations complémentaires » et « Exécuter quand même ».</p>
<h2>Installer sous Linux</h2><p>Rends le fichier exécutable (clic droit, Propriétés, Permissions) puis double-clique dessus.</p>
<h2>Vérifier l'empreinte</h2><pre>Windows (PowerShell) : Get-FileHash .\\GambitLab_x64-setup.exe
Linux : sha256sum GambitLab_amd64.AppImage</pre>
<h2>Configuration</h2><p>Windows 10 ou 11, ou un Linux récent, processeur 64 bits, 400 Mo d'espace libre. Une connexion n'est nécessaire que pour le multijoueur, Chess.com et le coach.</p>
<h2>Où sont mes parties ?</h2><p>Sur ton ordinateur. Une sauvegarde se crée depuis Paramètres, Données : elle va dans Documents, dossier GambitLab/Sauvegardes.</p>
<h2>iPhone, iPad et Android</h2><p>Ouvre la <a href="/app/">version web</a> dans Safari ou Chrome, puis « Partager » et « Sur l'écran d'accueil » (iPhone) ou le menu et « Ajouter à l'écran d'accueil » (Android). Elle demande une connexion, car les calculs se font sur le serveur.</p><h2>Retrouver mes parties sur plusieurs appareils</h2><p>Dans ton profil, « Mes appareils », active la synchronisation puis scanne le QR code depuis l'autre appareil. Sur iPhone, ajoute d'abord GambitLab à l'écran d'accueil, ouvre-le depuis l'icône, puis photographie le QR code ou colle la clé. Garde la clé de secours : sans elle et sans appareil relié, personne ne peut récupérer tes données.</p>`,
    ),
  );

  app.get("/mentions-legales", async (_request, reply) => {
    const l = legal();
    return html(
      reply,
      "Mentions légales",
      `<h1>Mentions légales</h1>
<h2>Éditeur</h2><p>${l.publisher ? esc(l.publisher) : missing}</p>
<h2>Contact</h2><p>${contactLink(l.contact)}</p>
<h2>Hébergement</h2><p>${l.host ? esc(l.host) : missing}</p>
<h2>Nature du site</h2><p>Site personnel non professionnel, gratuit, sans publicité ni vente.</p>
<h2>Marques</h2><p>GambitLab est un projet indépendant. Chess.com, Stockfish, Windows et Linux appartiennent à leurs propriétaires respectifs. GambitLab n'est ni affilié à Chess.com, ni approuvé par Chess.com.</p>`,
    );
  });

  app.get("/confidentialite", async (_request, reply) => {
    const l = legal();
    return html(
      reply,
      "Politique de confidentialité",
      `<h1>Politique de confidentialité</h1>
<p>Responsable du traitement : ${l.publisher ? esc(l.publisher) : missing}. Contact : ${contactLink(l.contact)}.</p>
<h2>Ce qui reste sur ton ordinateur</h2><p>Tes parties, ton profil, tes réglages et tes sauvegardes. Sans compte, le serveur ne les reçoit pas, sauf ce qui est indiqué ci-dessous. Dans la version web, les positions à analyser sont envoyées au serveur pour le calcul, sans être enregistrées.</p>
<h2>Ce que le serveur traite</h2>
<div class="table"><table><thead><tr><th>Donnée</th><th>Pourquoi</th><th>Durée</th></tr></thead><tbody>
<tr><td>Identifiant aléatoire d'installation, version de l'app, pseudo utilisé en multijoueur</td><td>Sécurité et détection des abus</td><td>${RETENTION_DAYS} jours</td></tr>
<tr><td>Journal technique : date, page ou fonction appelée, résultat, durée, salles créées et rejointes, fin de partie</td><td>Sécurité et bon fonctionnement</td><td>${RETENTION_DAYS} jours</td></tr>
<tr><td>Visites du site, sans cookie ni traqueur : un compteur par jour et par page, le nom du site d'où tu viens (pas l'adresse complète) et le nombre de téléchargements par système. Pour compter un visiteur une seule fois par jour, une empreinte brouillée de ton adresse et de ton navigateur est gardée en mémoire le temps de la journée, avec un sel aléatoire jamais enregistré : elle ne peut pas être retrouvée ni suivie d'un jour à l'autre</td><td>Savoir si le site est utile, sans suivre personne</td><td>Compteurs : sans limite (ils ne disent rien de personne). Empreinte : la journée</td></tr>
<tr><td>Pseudo, avatar, présentation, statistiques, et compte Chess.com si tu l'autorises</td><td>Montrer ton profil à ton adversaire</td><td>Durée de la salle, 30 minutes au plus après le départ des joueurs</td></tr>
<tr><td>Coups joués en multijoueur</td><td>Faire fonctionner la partie</td><td>Durée de la salle</td></tr>
<tr><td>Questions au coach</td><td>Répondre, avec une IA installée sur le serveur</td><td>Non enregistrées</td></tr>
<tr><td>Synchronisation, seulement si tu l'actives : une copie chiffrée de tes parties, de ton profil et de tes réglages. La clé reste sur tes appareils, le serveur ne peut pas la lire</td><td>Retrouver tes données sur tes appareils</td><td>Jusqu'à ce que tu l'effaces, ou ${SYNC_KEEP_DAYS} jours sans utilisation</td></tr>
<tr><td>Compte GambitLab, seulement si tu en crées un : identifiant et nom d'utilisateur chez le fournisseur de connexion (GitHub), ton pseudo, les dates de création et de dernière connexion, et pour chaque appareil connecté son type (app Windows, app Linux, navigateur) et ses dates. Aucun mot de passe : la connexion passe par le fournisseur, qui ne nous transmet que ton identifiant et ton nom d'utilisateur</td><td>Te reconnaître et gérer tes connexions</td><td>Jusqu'à la suppression du compte ; une connexion expire après 90 jours sans utilisation</td></tr><tr><td>Photo de profil, seulement si tu en envoies une : l'image, recadrée et réduite (256 × 256) par l'app, débarrassée par le serveur de ses informations cachées (lieu, appareil, date). Visible par tes amis et tes adversaires</td><td>Afficher ton avatar</td><td>Jusqu'à ce que tu la retires ou supprimes ton compte</td></tr>
<tr><td>Photos publiques Chess.com de tes adversaires : quand une partie Chess.com est affichée, le serveur récupère la photo publique du joueur sur Chess.com et la garde 7 jours, pour que l'app n'ait jamais à contacter Chess.com elle-même</td><td>Afficher l'avatar de l'adversaire</td><td>7 jours</td></tr>
<tr><td>Sauvegarde du compte, si tu as un compte : tes parties, leurs analyses (les 400 plus récentes), ton profil (pseudo, avatar, présentation, pseudo Chess.com) et tes réglages, pour les retrouver en te connectant sur un autre appareil. Elle n'est pas chiffrée de bout en bout (contrairement à la synchronisation par clé) : le serveur la garde telle quelle et n'en transmet qu'une partie à tes amis : ta page de profil (statistiques, ouvertures jouées et tes 30 dernières parties terminées). Tu peux cacher tes parties dans Profil (« Montrer mes dernières parties à mes amis »). Les réglages d'IA (adresse, clé) n'en font jamais partie</td><td>Retrouver tes données avec ton compte</td><td>Jusqu'à la suppression de ton compte</td></tr>
<tr><td>Historique de la sauvegarde, si tu as un compte : à chaque synchronisation, un résumé de ce qui a changé (parties ajoutées, étoiles, cours, réglages modifiés) et l'appareil qui l'a envoyée ; les 10 dernières versions complètes de la sauvegarde. Les jours où tu t'es connecté et le type de chaque appareil. L'administrateur peut consulter ta fiche (sauf tes messages privés, sauf s'ils sont signalés) ; chaque consultation et chaque action est inscrite dans un journal</td><td>Aider en cas de problème, remettre une sauvegarde perdue, modérer</td><td>Jusqu'à la suppression de ton compte (les 500 dernières synchronisations au plus)</td></tr>
<tr><td>Si tu as un compte : ton code ami, tes amis, les demandes en cours et les joueurs que tu as bloqués</td><td>Faire fonctionner la liste d'amis</td><td>Jusqu'à ce que tu les retires ou que tu supprimes ton compte</td></tr>
<tr><td>Si tu as un compte : ta présence (en ligne, en partie, dernière activité), visible par tes amis seulement</td><td>Montrer à tes amis si tu es disponible</td><td>En mémoire du serveur, effacée à son redémarrage</td></tr>
<tr><td>Messages échangés avec tes amis</td><td>Les transmettre</td><td>30 jours. Un message signalé est lu par l'administrateur et gardé un an au plus pour traiter l'abus</td></tr>
<tr><td>Invitations à une partie</td><td>Prévenir ton ami</td><td>10 minutes, ou jusqu'à la fin de la salle</td></tr>
<tr><td>Pseudo Chess.com recherché</td><td>Interroger l'API publique de Chess.com</td><td>Non enregistré, sauf dans le profil montré à l'adversaire</td></tr></tbody></table></div>
<p>L'adresse IP publique, quand le serveur la reçoit, est associée à l'identifiant d'installation pendant ${RETENTION_DAYS} jours pour la sécurité. En cas de blocage pour abus, l'identifiant, le pseudo, l'adresse IP et la raison sont conservés jusqu'au déblocage. Les messages du formulaire de contact sont conservés un an au plus.</p>
<h2>Base légale</h2><p>Le fonctionnement du service que tu demandes, et l'intérêt légitime à le protéger des abus.</p>
<h2>Destinataires</h2><p>L'éditeur seul. Aucune donnée n'est vendue, ni transmise à des fins publicitaires. Si tu choisis d'utiliser ta propre clé d'IA, tes questions vont directement à ce fournisseur.</p>
<h2>Cookies</h2><p>Aucun pour suivre les visiteurs. Deux cookies strictement nécessaires seulement : un pendant 10 minutes quand tu te connectes à ton compte depuis le site (il vérifie que c'est bien ton navigateur qui revient de la connexion), et celui de la connexion de l'administrateur. Ta session de compte est gardée dans ton navigateur, pas dans un cookie.</p>
<h2>Tes droits</h2><p>Si tu as un compte, tu peux depuis ton profil, à tout moment : télécharger les données qu'il contient, déconnecter tous tes appareils, et le supprimer définitivement (effacement immédiat).</p><p>Tu peux aussi demander l'accès, la rectification, l'effacement ou la limitation de tes données, et t'opposer à leur traitement, en écrivant au contact ci-dessus. Tu peux aussi saisir la CNIL (www.cnil.fr).</p>`,
    );
  });

  app.get("/conditions", async (_request, reply) =>
    html(
      reply,
      "Conditions d'utilisation",
      `<h1>Conditions d'utilisation</h1>
<p>GambitLab est gratuit et fourni en l'état, sans garantie de disponibilité ni de résultat.</p>
<h2>Bon usage</h2><ul><li>Pas de propos injurieux, haineux ou trompeurs dans les pseudos et profils.</li><li>Photo de profil : la tienne ou une image qui t'appartient, rien de choquant, d'intime ni la photo de quelqu'un d'autre sans son accord. L'administrateur peut retirer une photo.</li><li>Pas de tentative de perturber le service, de contourner ses limites ou d'accéder aux données d'autrui.</li><li>Pas d'aide extérieure pendant une partie contre une personne sans son accord.</li></ul>
<h2>Surveillance et accès</h2><p>L'activité du serveur est journalisée comme décrit dans la <a href="/confidentialite">politique de confidentialité</a>. L'accès au serveur peut être limité ou bloqué en cas d'abus. Pour contester un blocage, utilise le <a href="/contact">formulaire de contact</a>.</p>
<h2>Coach IA</h2><p>Ses réponses sont produites par une IA et peuvent être inexactes.</p>
<h2>Droits</h2><p>Les composants libres restent soumis à leurs <a href="/licences">licences</a>, qui priment sur ces conditions.</p>`,
    ),
  );

  app.get("/contact", async (_request, reply) =>
    html(
      reply,
      "Contact",
      `<h1>Contact</h1><p>Question, problème, demande sur tes données ou contestation d'un blocage.</p>
<form id="contact" class="contact"><label>Comment te répondre ? (e-mail ou pseudo, facultatif)<br><input name="reply" maxlength="120" autocomplete="email"></label>
<label>Message<br><textarea name="text" rows="7" minlength="10" maxlength="3000" required></textarea></label>
<label class="trap" aria-hidden="true">Site web<input name="website" tabindex="-1" autocomplete="off"></label>
<button>Envoyer</button><p id="contactStatus" role="status"></p></form>
<p class="muted">Ton message est lu par l'éditeur seul et conservé un an au plus.</p><script src="/site/contact.js" defer></script>`,
    ),
  );

  // Sign in or create an account from the website: the same session as the game's web version
  app.get("/compte", async (_request, reply) =>
    html(
      reply,
      "Mon compte",
      `<section class="auth" data-account-page><h1>Ton compte GambitLab</h1>
<p>Gratuit. Sans compte, joue contre les bots, analyse tes parties et rejoins la salle d'un ami avec son code. Avec un compte, ajoute le coach IA, les problèmes, tes salles et tes amis.</p>
<p class="muted">Pas de mot de passe : tu te connectes avec un compte que tu as déjà. Si c'est ta première fois, ton compte GambitLab est créé à ce moment. Tes parties restent sur ton appareil.</p>
<div class="auth-providers" data-providers><p class="muted">Chargement...</p></div>
<p class="muted">En continuant, tu acceptes les <a href="/conditions">conditions</a>. Ce que nous gardons : <a href="/confidentialite">confidentialité</a>.</p></section>`,
    ),
  );

  // Code signing policy, required by the SignPath Foundation
  app.get("/signature-du-code", async (_request, reply) =>
    html(
      reply,
      "Signature du code",
      `<h1>Signature du code</h1>
<p><strong>Free code signing provided by <a href="https://signpath.io">SignPath.io</a>, certificate by <a href="https://signpath.org">SignPath Foundation</a>.</strong></p>
<p>La signature du code de GambitLab est fournie gratuitement par SignPath.io, avec un certificat de la SignPath Foundation (mise en place en cours). Elle permet à Windows de vérifier que l'installeur vient bien de ce projet et n'a pas été modifié.</p>
<h2>Ce qui est signé</h2>
<p>L'installeur Windows de GambitLab et le programme qu'il installe. Ils sont construits automatiquement par GitHub Actions, à partir du code public du dépôt <a href="https://github.com/adrienbland/gambitlab">adrienbland/gambitlab</a>, pour chaque version publiée. Aucun fichier construit à la main n'est signé.</p>
<h2>Rôles</h2>
<div class="table"><table><thead><tr><th>Rôle</th><th>Membres</th></tr></thead><tbody>
<tr><td>Auteurs et relecteurs (committers and reviewers)</td><td><a href="https://github.com/adrienbland">adrienbland</a></td></tr>
<tr><td>Approbation des signatures (approvers)</td><td><a href="https://github.com/adrienbland">adrienbland</a></td></tr></tbody></table></div>
<h2>Confidentialité</h2>
<p>GambitLab n'échange des données qu'avec son propre serveur, gambitlab.fr, pour ses fonctions en ligne (multijoueur, coach, synchro chiffrée, diagnostic Chess.com) et la recherche de mises à jour, sauf si tu choisis toi-même un autre service d'IA dans les réglages (ta propre clé API ou ton Ollama). Le détail : <a href="/confidentialite">politique de confidentialité</a>.</p>
<p lang="en">This program only exchanges data with the GambitLab server (gambitlab.fr), for its online features and update checks, as described in the privacy policy. It does not transfer any information to other networked systems, unless the user configures their own AI provider in the settings.</p>
<h2>Vérifier la signature</h2>
<p>Sous Windows : clic droit sur l'installeur, Propriétés, onglet « Signatures numériques ».</p>`,
    ),
  );

  app.get("/licences", async (_request, reply) => {
    const m = readManifest();
    const l = legal();
    return html(
      reply,
      "Licences",
      `<h1>Licences</h1>
<p>GambitLab est un logiciel libre, distribué sous licence <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0-or-later</a>, sans aucune garantie. Il utilise les composants suivants.</p>
<div class="table"><table><thead><tr><th>Composant</th><th>Licence</th></tr></thead><tbody>
<tr><td><a href="https://github.com/official-stockfish/Stockfish">Stockfish</a> (programme séparé)</td><td>GPL-3.0</td></tr>
<tr><td><a href="https://github.com/lichess-org/chessground">chessground</a></td><td>GPL-3.0-or-later</td></tr>
<tr><td><a href="https://github.com/niklasf/chessops">chessops</a></td><td>GPL-3.0-or-later</td></tr>
<tr><td>Pièces « cburnett », Colin M.L. Burnett</td><td>GPL-2.0-or-later</td></tr>
<tr><td>Pièces « Merida », Armando Hernandez Marroquin (via Lichess)</td><td>GPL-2.0-or-later</td></tr>
<tr><td>Pièces « Chessnut », Alexis Luengas (via Lichess)</td><td>Apache-2.0</td></tr>
<tr><td>Pièces « Celtique », « Fantaisie » et « Spatial », Maurizio Monge (via Lichess)</td><td>MIT</td></tr>
<tr><td>Pièces « Papier » (papercut), Nikolay Anzarov (via Lichess)</td><td>CC BY 4.0</td></tr>
<tr><td>Pièces « Minimal » (mpchess), Maxime Chupin (via Lichess)</td><td>GPL-3.0-or-later</td></tr>
<tr><td>Noms et lignes d'ouvertures, « chess-openings » de Lichess (github.com/lichess-org/chess-openings)</td><td>CC0 (domaine public)</td></tr>
<tr><td>Tauri et ses extensions</td><td>MIT ou Apache-2.0</td></tr>
<tr><td>React, Fastify, zod, Tailwind CSS</td><td>MIT</td></tr>
<tr><td>Three.js (3D du site)</td><td>MIT</td></tr>
<tr><td>Lucide (icônes)</td><td>ISC</td></tr>
<tr><td>qrcode-generator, jsQR</td><td>MIT, Apache-2.0</td></tr>
<tr><td>Polices Fraunces et Manrope (site)</td><td>OFL-1.1</td></tr></tbody></table></div>
<h2>Code source</h2><p>${
        m?.source
          ? `Le code source correspondant à la version ${esc(m.version)} : <a href="${esc(new URL(m.source).pathname)}">télécharger</a>.`
          : `Pour recevoir le code source correspondant, écris à : ${contactLink(l.contact)}.`
      }</p>`,
    );
  });
  return { page: html };
}
