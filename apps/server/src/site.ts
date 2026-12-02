import fs from "node:fs";
import path from "node:path";
import type { FastifyInstance, FastifyReply } from "fastify";
import { RETENTION_DAYS } from "./monitor.js";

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
<link rel="icon" href="/site/icon.png"><link rel="stylesheet" href="/site/style.css"></head>
<body><header><a class="brand" href="/"><img src="/site/icon.png" alt="" width="32" height="32">GambitLab</a>
<nav><a href="/#telecharger">Télécharger</a><a href="/nouveautes">Nouveautés</a><a href="/aide">Aide</a></nav></header>
<main>${body}</main>
<footer><a href="/mentions-legales">Mentions légales</a><a href="/confidentialite">Confidentialité</a>
<a href="/conditions">Conditions</a><a href="/contact">Contact</a><a href="/licences">Licences</a></footer></body></html>`;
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
    } else if (line.startsWith("- ")) {
      if (!list) out.push("<ul>");
      list = true;
      out.push(`<li>${esc(line.slice(2))}</li>`);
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
  { updatesDir, siteDir, changelog }: { updatesDir: string; siteDir: string; changelog: string },
): void {
  const readManifest = (): Manifest | null => {
    try {
      return JSON.parse(fs.readFileSync(path.join(updatesDir, "latest.json"), "utf8")) as Manifest;
    } catch {
      return null;
    }
  };
  const html = (reply: FastifyReply, title: string, body: string) =>
    reply.type("text/html; charset=utf-8").send(layout(title, body));

  app.get("/updates/latest.json", async (_request, reply) => {
    const manifest = readManifest();
    if (!manifest) return reply.status(404).send({ error: "Aucune version publiée." });
    return reply.header("Cache-Control", "no-cache").send(manifest);
  });

  app.get<{ Params: { name: string } }>("/updates/files/:name", async (request, reply) => {
    const { name } = request.params;
    const file = path.join(updatesDir, "files", name);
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

  const ASSET_TYPES: Record<string, string> = {
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".png": "image/png",
    ".webp": "image/webp",
  };
  app.get<{ Params: { "*": string } }>("/site/*", async (request, reply) => {
    const name = request.params["*"];
    const type = ASSET_TYPES[path.extname(name)];
    if (!type || name === "admin.js" || !/^(img\/)?[a-z0-9-]+\.[a-z]+$/.test(name) || !fs.existsSync(path.join(siteDir, name))) {
      return reply.status(404).send({ error: "Introuvable." });
    }
    return reply
      .type(type)
      .header("Cache-Control", "public, max-age=3600")
      .send(fs.readFileSync(path.join(siteDir, name)));
  });

  app.get("/", async (_request, reply) => {
    const m = readManifest();
    const card = (platform: string, label: string, hint: string) => {
      const p = m?.platforms[platform];
      if (!p) return `<div class="dl off"><strong>${label}</strong><span>Bientôt disponible</span></div>`;
      const size = p.size ? `${Math.round(p.size / 1048576)} Mo` : "";
      return `<div class="dl"><a class="btn" href="${esc(new URL(p.url).pathname)}">Télécharger pour ${label}</a>
<span>${[hint, size].filter(Boolean).join(" · ")}</span>
${p.sha256 ? `<details><summary>Empreinte SHA-256</summary><code>${esc(p.sha256)}</code></details>` : ""}</div>`;
    };
    return html(
      reply,
      "GambitLab, studio d'échecs",
      `<section class="hero"><h1>Joue, analyse, progresse.</h1>
<p>Un studio d'échecs gratuit pour Windows et Linux, sans publicité et sans compte.</p></section>
<section id="telecharger"><h2>${m ? `Version ${esc(m.version)}` : "Téléchargement"}</h2>
${m ? `<p class="muted">Publiée le ${date(m.pub_date)}</p>` : ""}
<div class="grid">${card("windows-x86_64", "Windows", "Windows 10 ou 11, 64 bits")}${card("linux-x86_64", "Linux", "AppImage, 64 bits")}</div>
<p class="muted">Les mises à jour suivantes sont proposées dans l'app. <a href="/aide">Aide à l'installation</a></p></section>
<section><h2>Dans l'app</h2><div class="grid three">
<article><h3>Des bots de tous niveaux</h3><p>De 400 à 3000 Elo, avec 7 styles de jeu, des indices et la reprise de coup.</p></article>
<article><h3>Un bilan compréhensible</h3><p>Chaque coup expliqué en toutes lettres, avec le meilleur coup montré sur l'échiquier.</p></article>
<article><h3>Avec tes amis</h3><p>Une salle par code ou par lien, pendules, revanche et profils.</p></article>
<article><h3>Un coach IA</h3><p>Il répond à partir de faits calculés sur la position.</p></article>
<article><h3>Ton compte Chess.com</h3><p>Tes dernières parties importées et analysées, sans mot de passe.</p></article>
<article><h3>Hors-ligne</h3><p>Bots, analyse et historique fonctionnent sans connexion.</p></article></div></section>
<section class="shots"><img src="/site/img/match.webp" alt="Partie contre un bot" loading="lazy">
<img src="/site/img/bilan.webp" alt="Bilan de partie avec les flèches du coup joué et du meilleur coup" loading="lazy"></section>
${m ? `<section><h2>Nouveautés</h2><pre>${esc(m.notes)}</pre><p><a href="/nouveautes">Toutes les versions</a></p></section>` : ""}`,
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
<h2>iPhone et Android</h2><p>Il n'existe pas d'app mobile.</p>`,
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
<h2>Ce qui reste sur ton ordinateur</h2><p>Tes parties, ton profil, tes réglages et tes sauvegardes. Le serveur ne les reçoit pas, sauf ce qui est indiqué ci-dessous.</p>
<h2>Ce que le serveur traite</h2>
<div class="table"><table><thead><tr><th>Donnée</th><th>Pourquoi</th><th>Durée</th></tr></thead><tbody>
<tr><td>Identifiant aléatoire d'installation, version de l'app, pseudo utilisé en multijoueur</td><td>Sécurité et détection des abus</td><td>${RETENTION_DAYS} jours</td></tr>
<tr><td>Journal technique : date, page ou fonction appelée, résultat, durée, salles créées et rejointes, fin de partie</td><td>Sécurité et bon fonctionnement</td><td>${RETENTION_DAYS} jours</td></tr>
<tr><td>Pseudo, avatar, présentation, statistiques, et compte Chess.com si tu l'autorises</td><td>Montrer ton profil à ton adversaire</td><td>Durée de la salle, 30 minutes au plus après le départ des joueurs</td></tr>
<tr><td>Coups joués en multijoueur</td><td>Faire fonctionner la partie</td><td>Durée de la salle</td></tr>
<tr><td>Questions au coach</td><td>Répondre, avec une IA installée sur le serveur</td><td>Non enregistrées</td></tr>
<tr><td>Pseudo Chess.com recherché</td><td>Interroger l'API publique de Chess.com</td><td>Non enregistré, sauf dans le profil montré à l'adversaire</td></tr></tbody></table></div>
<p>L'adresse IP publique, quand le serveur la reçoit, est associée à l'identifiant d'installation pendant ${RETENTION_DAYS} jours pour la sécurité. En cas de blocage pour abus, l'identifiant, le pseudo, l'adresse IP et la raison sont conservés jusqu'au déblocage. Les messages du formulaire de contact sont conservés un an au plus.</p>
<h2>Base légale</h2><p>Le fonctionnement du service que tu demandes, et l'intérêt légitime à le protéger des abus.</p>
<h2>Destinataires</h2><p>L'éditeur seul. Aucune donnée n'est vendue, ni transmise à des fins publicitaires. Si tu choisis d'utiliser ta propre clé d'IA, tes questions vont directement à ce fournisseur.</p>
<h2>Cookies</h2><p>Aucun pour les visiteurs. Un seul cookie, strictement nécessaire, sert à la connexion de l'administrateur.</p>
<h2>Tes droits</h2><p>Tu peux demander l'accès, la rectification, l'effacement ou la limitation de tes données, et t'opposer à leur traitement, en écrivant au contact ci-dessus. Tu peux aussi saisir la CNIL (www.cnil.fr).</p>`,
    );
  });

  app.get("/conditions", async (_request, reply) =>
    html(
      reply,
      "Conditions d'utilisation",
      `<h1>Conditions d'utilisation</h1>
<p>GambitLab est gratuit et fourni en l'état, sans garantie de disponibilité ni de résultat.</p>
<h2>Bon usage</h2><ul><li>Pas de propos injurieux, haineux ou trompeurs dans les pseudos et profils.</li><li>Pas de tentative de perturber le service, de contourner ses limites ou d'accéder aux données d'autrui.</li><li>Pas d'aide extérieure pendant une partie contre une personne sans son accord.</li></ul>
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
<tr><td>Tauri et ses extensions</td><td>MIT ou Apache-2.0</td></tr>
<tr><td>React, Fastify, zod, Tailwind CSS</td><td>MIT</td></tr>
<tr><td>Lucide (icônes)</td><td>ISC</td></tr></tbody></table></div>
<h2>Code source</h2><p>${
        m?.source
          ? `Le code source correspondant à la version ${esc(m.version)} : <a href="${esc(new URL(m.source).pathname)}">télécharger</a>.`
          : `Pour recevoir le code source correspondant, écris à : ${contactLink(l.contact)}.`
      }</p>`,
    );
  });
}
