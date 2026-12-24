// Takes the pictures of the Tuto tab again (apps/desktop/public/tuto/*.webp) from the preview
// (scripts/preview.sh), with made-up players kept in the preview's own data, never production's.
//   PLAYWRIGHT=/path/to/playwright-core/index.mjs node scripts/tuto-captures.mjs [name…]
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const { chromium } = await import(process.env.PLAYWRIGHT ?? "playwright-core");
const Database = createRequire(join(root, "apps/server/package.json"))("better-sqlite3");
const host = process.env.GAMBITLAB_PREVIEW_URL ?? `http://${/^GAMBITLAB_TEST_BIND=(.*)$/m.exec(readFileSync(join(root, ".env"), "utf8"))[1]}:4103/app/`;
const only = process.argv.slice(2);
const out = join(root, "apps/desktop/public/tuto");
const now = Date.now();
const DAY = 86_400_000;

// ------------------------------------------------------------------------------ Made-up players
const TOKEN = "tuto-captures-token-of-the-preview-only";
const db = new Database(join(process.env.GAMBITLAB_PREVIEW_DIR ?? join(homedir(), ".local/share/gambitlab-preview"), "apps/server/data/gambitlab.db"));
const PEOPLE = [["tuto-camille", "Camille", "4821", "queen", "rose", "CAM123"], ["tuto-emma", "Emma", "1207", "knight", "sky", "EMM123"], ["tuto-lucas", "Lucas", "3356", "rook", "emerald", "LUC123"]];
const insert = (table, row) => db.prepare(`INSERT OR REPLACE INTO ${table} (${Object.keys(row).join(", ")}) VALUES (${Object.keys(row).map(() => "?").join(", ")})`).run(...Object.values(row));
db.transaction(() => {
  for (const [id, name, tag, avatar, color, code] of PEOPLE) {
    db.prepare("DELETE FROM users WHERE id = ?").run(id);
    insert("users", { id, name, tag, avatar, color, name_key: name.toLowerCase(), created_at: now - 90 * DAY, last_seen: now });
    insert("friend_codes", { user_id: id, code });
  }
  insert("sessions", { token_hash: createHash("sha256").update(TOKEN).digest(), user_id: "tuto-camille", device: "Ordinateur", created_at: now, expires_at: now + DAY });
  for (const b of ["tuto-emma", "tuto-lucas"]) insert("friendships", { a: "tuto-camille", b, status: "accepted", requested_by: b, created_at: now - 20 * DAY });
  db.prepare("INSERT INTO messages (from_id, to_id, body, created_at) VALUES (?, ?, ?, ?)").run("tuto-lucas", "tuto-camille", "Salut ! Une partie ce soir ?", now - 240_000);
})();
db.close();

const G = [
  ["1. e4 e5 2. f4 exf4 3. Bc4 Qh4+ 4. Kf1 b5 5. Bxb5 Nf6 6. Nf3 Qh6 7. d3 Nh5 8. Nh4 Qg5 9. Nf5 c6 10. g4 Nf6 11. Rg1 cxb5 12. h4 Qg6 13. h5 Qg5 14. Qf3 Ng8 15. Bxf4 Qf6 16. Nc3 Bc5 17. Nd5 Qxb2 18. Bd6 Bxg1 19. e5 Qxa1+ 20. Ke2 Na6 21. Nxg7+ Kd8 22. Qf6+ Nxf6 23. Be7#", "Gambit du roi", "win"],
  ["1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Nb8 10. d4 Nbd7", "Partie espagnole", "win"],
  ["1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 Nbd7 7. Rc1 c6", "Gambit dame refusé", "loss"],
  ["1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. h4 h6", "Défense Caro-Kann", "draw"],
  ["1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6", "Défense sicilienne", "win"],
  ["1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5", "Défense est-indienne", "win"],
];
const games = G.map(([pgn, openingName, r], i) => {
  const black = i % 2 === 1;
  const at = now - i * 0.9 * DAY - 3_600_000;
  const won = r === "win" ? !black : black;
  return {
    id: `g${i}`, playedAt: new Date(at).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" }), timestamp: at, updatedAt: at, mode: "bot",
    whiteName: black ? "Capitaine Roque" : "Camille", blackName: black ? "Camille" : "Capitaine Roque", resultLabel: r === "draw" ? "½-½" : won ? "1-0" : "0-1",
    playerResult: r, playerColor: black ? "black" : "white", openingName, pgn, bot: { elo: 1400, playstyle: "human_balanced" },
  };
});

// ------------------------------------------------------------------------------------- Browser
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "/usr/bin/google-chrome", args: ["--no-sandbox"] });
const encoder = await browser.newPage();
const failed = [];

async function open() {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: "fr-FR", reducedMotion: "reduce" });
  const page = await context.newPage();
  page.setDefaultTimeout(12_000);
  const store = {
    gambitlab_tour_v1: { done: true }, gambitlab_seen_version_v1: "9.9.9", gambitlab_login_prompt_v1: now,
    gambitlab_settings_v1: { name: "Camille", avatar: "queen", color: "rose", updatedAt: now }, gambitlab_saved_games_v1: games,
    gambitlab_lessons_v1: { done: { "caro-idea": { at: now - DAY, perfect: true } } },
    gambitlab_account_v1: { token: TOKEN, account: { id: "tuto-camille", name: "Camille", tag: "4821", createdAt: now - 90 * DAY, identities: [{ provider: "github", login: "camille" }] } },
  };
  await page.addInitScript((s) => {
    if (sessionStorage.seeded) return;
    sessionStorage.seeded = 1;
    for (const [k, v] of Object.entries(s)) localStorage.setItem(k, JSON.stringify(v));
  }, store);
  await page.goto(host, { timeout: 60_000 });
  await page.waitForTimeout(4000);
  // Titles won by these games: one message each
  for (const later = page.getByRole("button", { name: /^Plus tard/ }); await later.count(); await page.waitForTimeout(500)) await later.first().click();
  return page;
}
/** Saves a picture as WebP: the whole window, or one block of the page */
async function shot(page, name, block) {
  await page.waitForTimeout(700);
  if (only.length && !only.includes(name)) return;
  if (block) await block.scrollIntoViewIfNeeded();
  const png = await (block ?? page).screenshot();
  const webp = await encoder.evaluate(async (b64) => {
    const img = new Image();
    img.src = `data:image/png;base64,${b64}`;
    await img.decode();
    const c = document.createElement("canvas");
    [c.width, c.height] = [img.width, img.height];
    c.getContext("2d").drawImage(img, 0, 0);
    return c.toDataURL("image/webp", 0.86).split(",")[1];
  }, png.toString("base64"));
  (await import("node:fs")).writeFileSync(join(out, `${name}.webp`), Buffer.from(webp, "base64"));
  console.log(name);
}
const nav = async (page, id) => {
  await page.locator(`[data-nav="${id}"]:visible`).first().click();
  await page.waitForTimeout(500);
};
const button = (page, name) => page.getByRole("button", { name }).first();
/** The titled block of a page */
const block = (page, title) => page.locator("section, .card, main > div").filter({ has: page.getByRole("heading", { name: title }) }).last();
/** The card a title is written in */
const card = (page, title) => page.getByRole("heading", { name: title }).first().locator("xpath=ancestor::*[contains(@class, 'rounded-')][1]");
async function step(name, run) {
  const page = await open();
  try {
    await run(page);
  } catch (e) {
    failed.push(name);
    console.log(`ÉCHEC ${name} : ${e.message.split("\n")[0]}`);
    await page.screenshot({ path: `/tmp/tuto-${name}.png` });
  }
  await page.context().close();
}

await step("accueil", async (page) => {
  await shot(page, "accueil");
  await shot(page, "jouer-bot", card(page, /contre un bot/i));
  await shot(page, "idees-modes", block(page, /idées de modes/i));
  await button(page, /^Enregistrer ces règles/).click();
  await page.waitForTimeout(600);
  await page.getByPlaceholder("Nom du mode").first().fill("Blitz du soir");
  await page.getByRole("button", { name: "Enregistrer", exact: true }).first().click();
  await shot(page, "modes", block(page, /^mes modes/i));
});
await step("jeu", async (page) => {
  await page.getByRole("button", { name: /^Jouer$/ }).last().click();
  await page.waitForTimeout(6000);
  await shot(page, "partie-bot");
});
await step("salle", async (page) => {
  await button(page, "Créer une salle").click();
  await page.waitForTimeout(1500);
  await shot(page, "salle");
});
await step("listes", async (page) => {
  await nav(page, "games");
  await shot(page, "mes-parties");
  await nav(page, "analysis");
  await shot(page, "analyser");
});
await step("resume", async (page) => {
  await nav(page, "games");
  await page.getByText("Gambit du roi").first().click();
  await page.getByText("Ce qu'il faut en retenir").waitFor({ timeout: 120_000 });
  await shot(page, "resume");
  await shot(page, "meilleurs-moments", block(page, /meilleurs moments/i));
  await shot(page, "erreurs", block(page, /retravaille tes erreurs/i));
  await page.getByRole("button", { name: "Rejouer", exact: true }).last().click();
  await page.waitForTimeout(1200);
  await shot(page, "exercice");
  await button(page, "Un indice").click();
  await shot(page, "exercice-indice");
  await button(page, "Retour au résumé").click();
  await button(page, "Revoir coup par coup").click();
  await page.waitForTimeout(1500);
  for (let i = 0; i < 4 && !(await page.getByText("Gaffe").isVisible().catch(() => false)); i++) await button(page, /erreur suivante/i).click();
  await page.waitForTimeout(1500);
  await shot(page, "analyse");
  const board = await page.locator("cg-board").first().boundingBox();
  const at = (sq) => [board.x + ((sq.charCodeAt(0) - 96.5) * board.width) / 8, board.y + ((8.5 - Number(sq[1])) * board.height) / 8];
  await page.mouse.click(...at("g7"));
  await page.mouse.click(...at("g5"));
  await page.waitForTimeout(4000);
  await shot(page, "variante");
  await button(page, /revenir à la partie/i).click();
  await page.waitForTimeout(1500);
  await page.locator('[data-tour="review-tabs"]').getByText("Moteur").click();
  await page.waitForTimeout(3000);
  await shot(page, "moteur");
  await page.locator('[data-tour="review-tabs"]').getByText("Coach").click();
  await shot(page, "coach");
});
const menu = async (page, entry) => {
  await page.locator("header button").last().click();
  await page.getByRole("menuitem", { name: entry }).click();
  await page.waitForTimeout(700);
};
await step("profil", async (page) => {
  await menu(page, /ma page/i);
  if (await button(page, /modifier/i).count()) await button(page, /modifier/i).click();
  await shot(page, "profil");
  await shot(page, "compte", card(page, "Compte GambitLab"));
  await page.getByRole("heading", { name: "Compte Chess.com" }).scrollIntoViewIfNeeded();
  await shot(page, "synchro");
});
await step("parametres", async (page) => {
  await menu(page, /^paramètres/i);
  await shot(page, "parametres");
  await page.getByText("Coach IA", { exact: true }).first().click();
  // The address of the preview is nobody's business
  await page.locator('input[value^="http"]').first().evaluate((e) => (e.value = "https://gambitlab.fr"));
  await shot(page, "param-coach");
});
await step("cours", async (page) => {
  await nav(page, "training");
  await page.locator('[data-tour="training-lessons"]').click();
  await page.waitForTimeout(900);
  await shot(page, "cours");
  await page.getByPlaceholder(/^Un nom/).fill("caro");
  await page.waitForTimeout(500);
  await page.getByRole("button", { name: /^La Caro-Kann/ }).first().click();
  await page.waitForTimeout(700);
  await shot(page, "cours-page");
  await page.getByRole("button", { name: /^Continuer/ }).locator("visible=true").first().click();
  await page.waitForTimeout(3500);
  await shot(page, "cours-lecon");
  await page.locator("header button", { hasText: "Retour" }).first().click();
  await page.getByRole("button", { name: /^Partie surprise/ }).locator("visible=true").first().click();
  await page.waitForTimeout(3500);
  await shot(page, "surprise");
});
await step("diagnostic", async (page) => {
  await nav(page, "training");
  await button(page, /mes points faibles/i).click();
  await shot(page, "diagnostic");
});
await step("amis", async (page) => {
  await page.locator('header button[title*="mis"]').first().click();
  await shot(page, "amis");
  await page.locator('button[title="Message"]').last().click();
  await shot(page, "amis-message");
});

await browser.close();
if (failed.length) console.log(`À revoir : ${failed.join(", ")} (/tmp/tuto-*.png)`);
