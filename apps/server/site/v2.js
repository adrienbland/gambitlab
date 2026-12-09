// GambitLab site, redesign prototype (/v2). The 3D scene (Three.js) lives in v2-scene.js,
// built from site-src; this file drives the text around it and the rest of the page.
import { startScene } from "./v2-scene.js";

const $ = (s, r = document) => r.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const scene = $("#scene");
const pin = $(".pin", scene);

// What the coach says about each move of the Opera Game: why, not only what
const WHY = [
  "1. e4 — Les Blancs prennent le centre et ouvrent la route au fou et à la dame.",
  "1… e5 — Les Noirs répondent au centre, coup pour coup.",
  "2. Cf3 — Le cavalier attaque e5 et se développe vers le centre.",
  "2… d6 — La défense Philidor : solide, mais elle enferme le fou f8.",
  "3. d4 — Morphy ouvre le jeu tout de suite : il est en avance de développement.",
  "3… Fg4 — Le fou cloue le cavalier contre la dame.",
  "4. dxe5 — Les Blancs prennent : les Noirs doivent céder leur fou ou perdre un pion.",
  "4… Fxf3 — Le fou se donne pour garder le pion. Les Blancs gagnent la paire de fous.",
  "5. Dxf3 — La dame reprend et se place, active.",
  "5… dxe5 — Égalité de matériel, mais les Noirs ont deux pièces de moins en jeu.",
  "6. Fc4 — Le fou vise f7, le point faible près du roi noir.",
  "6… Cf6 — Le cavalier bloque la menace de mat en f7.",
  "7. Db3 — Double attaque : la dame vise b7 et f7 à la fois.",
  "7… De7 — La dame défend f7, mais abandonne b7.",
  "8. Cc3 — Morphy préfère développer plutôt que prendre le pion. Le temps compte plus.",
  "8… c6 — Les Noirs ferment la diagonale de la dame, mais perdent encore un temps.",
  "9. Fg5 — Clouage : le cavalier f6 ne peut plus bouger sans perdre la dame.",
  "9… b5 — Les Noirs chassent le fou… et ouvrent leur propre roi.",
  "10. Cxb5 — Un cavalier donné pour ouvrir les lignes vers le roi.",
  "10… cxb5 — Les Noirs prennent. La colonne c et la diagonale s'ouvrent.",
  "11. Fxb5+ — Échec : le fou revient avec force.",
  "11… Cbd7 — Le cavalier s'interpose, mais il est cloué à son tour.",
  "12. O-O-O — Grand roque : le roi à l'abri, la tour arrive sur la colonne d.",
  "12… Td8 — La tour noire défend d7, la seule pièce qui protège tout.",
  "13. Txd7 — Une tour donnée pour éliminer le défenseur.",
  "13… Txd7 — La tour noire reprend, mais d7 reste faible.",
  "14. Td1 — La deuxième tour rejoint l'attaque sur d7.",
  "14… De6 — La dame noire vient aider, trop tard.",
  "15. Fxd7+ — Le fou prend avec échec et ouvre la diagonale de la dame.",
  "15… Cxd7 — Forcé : le cavalier reprend.",
  "16. Db8+ — La dame se sacrifie ! Le cavalier est obligé de la prendre.",
  "16… Cxb8 — Il n'y a pas d'autre coup légal.",
  "17. Td8# — Échec et mat. Une tour et un fou suffisent : la dame a payé le passage.",
];
// The giant wordmark fills the width exactly, whatever the font and the screen
function fit() {
  for (const el of document.querySelectorAll(".wordmark")) {
    el.style.fontSize = "100px";
    const range = document.createRange();
    range.selectNodeContents(el);
    const natural = range.getBoundingClientRect().width || 1;
    el.style.fontSize = `${Math.floor((100 * el.parentElement.clientWidth * 0.97) / natural)}px`;
  }
}
fit();
document.fonts?.ready.then(fit);
addEventListener("resize", fit);

startScene({ canvas: $("#gl"), scene, pin });

// ----------------------------------------------------------------- one game, explained (flat board)
const MOVES = "e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8".split(" ");
const FILES = "abcdefgh";
const ROW = "rook knight bishop queen king bishop knight rook".split(" ");
const board = $("#b2d");
const squares = {};
for (let r = 8; r >= 1; r--)
  for (let f = 0; f < 8; f++) {
    const sq = document.createElement("i");
    sq.className = `sq ${(f + r) % 2 ? "l" : "d"}`;
    board.append(sq);
    squares[`${FILES[f]}${r}`] = sq;
  }
const men = [];
FILES.split("").forEach((f, i) => {
  for (const [rank, color, role] of [[1, "white", ROW[i]], [2, "white", "pawn"], [7, "black", "pawn"], [8, "black", ROW[i]]]) {
    const img = document.createElement("img");
    img.src = `/site/pieces/${color}-${role}.svg`;
    img.alt = "";
    board.append(img);
    men.push({ img, home: `${f}${rank}`, sq: `${f}${rank}` });
  }
});
let ply = 0;
function show(n) {
  ply = Math.max(0, Math.min(MOVES.length, n));
  const at = new Map(men.map((m) => [m.home, m]));
  for (const m of men) {
    m.sq = m.home;
    m.gone = false;
  }
  let last = null;
  for (let i = 0; i < ply; i++) {
    const [from, to] = [MOVES[i].slice(0, 2), MOVES[i].slice(2, 4)];
    const m = at.get(from);
    const victim = at.get(to);
    if (victim) victim.gone = true;
    at.delete(from);
    at.set(to, m);
    m.sq = to;
    if (MOVES[i] === "e1c1") {
      const rook = at.get("a1");
      at.delete("a1");
      at.set("d1", rook);
      rook.sq = "d1";
    }
    last = [from, to];
  }
  for (const m of men) {
    const f = FILES.indexOf(m.sq[0]);
    const r = 8 - Number(m.sq[1]);
    m.img.style.transform = `translate(${f * 100}%, ${r * 100}%)`;
    m.img.classList.toggle("gone", !!m.gone);
  }
  for (const [name, el] of Object.entries(squares)) el.classList.toggle("hl", !!last && last.includes(name));
  const [move, why] = ply ? WHY[ply - 1].split(" — ") : ["Position de départ", "Les Blancs commencent. Appuie sur → ou laisse la partie se jouer."];
  $("#mvLabel").textContent = ply ? `Le coach · ${move}` : move;
  $("#mvWhy").textContent = why;
  $("#count").textContent = `${ply} / ${MOVES.length}`;
  $("#prog").style.width = `${(ply / MOVES.length) * 100}%`;
}
let timer = null;
const playBtn = $("#play");
function stop() {
  clearInterval(timer);
  timer = null;
  playBtn.textContent = ply >= MOVES.length ? "Rejouer" : "Lecture";
}
function play() {
  if (ply >= MOVES.length) show(0);
  playBtn.textContent = "Pause";
  timer = setInterval(() => {
    show(ply + 1);
    if (ply >= MOVES.length) stop();
  }, 2400);
}
playBtn.addEventListener("click", () => (timer ? stop() : play()));
$("#prev").addEventListener("click", () => (stop(), show(ply - 1)));
$("#next").addEventListener("click", () => (stop(), show(ply + 1)));
show(0);
// Starts by itself the first time the board comes into view
new IntersectionObserver((entries, obs) => {
  if (entries.some((e) => e.isIntersecting)) {
    obs.disconnect();
    if (!reduce) play();
  }
}, { threshold: 0.5 }).observe(board);

// ----------------------------------------------------------------- the bar follows the colour under it
const bar = $("#bar");
const darks = [...document.querySelectorAll(".dark, .story, .foot")];
const links = [...document.querySelectorAll('.links a[href^="#"]')];
function onScroll() {
  const y = 32;
  bar.classList.toggle("on-dark", darks.some((d) => {
    const r = d.getBoundingClientRect();
    return r.top <= y && r.bottom > y;
  }));
  bar.classList.toggle("scrolled", scrollY > scene.offsetHeight - innerHeight);
  for (const a of links) {
    const t = document.querySelector(a.getAttribute("href"));
    const r = t?.getBoundingClientRect();
    a.classList.toggle("cur", !!r && r.top <= innerHeight / 2 && r.bottom > innerHeight / 2);
  }
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ----------------------------------------------------------------- the index: one row open at a time
const rows = [...document.querySelectorAll(".rows > li")];
rows[0]?.classList.add("open");
for (const li of rows) {
  const btn = $(".row", li);
  btn.addEventListener("click", () => {
    const open = !li.classList.contains("open");
    for (const o of rows) {
      o.classList.remove("open");
      $(".row", o).setAttribute("aria-expanded", "false");
    }
    if (open) {
      li.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
    }
  });
}

// ----------------------------------------------------------------- cards lean toward the pointer
for (const card of document.querySelectorAll(".card")) {
  card.style.setProperty("--piece", `url(/site/pieces/black-${card.dataset.p}.svg)`);
  card.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || reduce) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width) * 2 - 1) * 7}deg`);
    card.style.setProperty("--rx", `${(((e.clientY - r.top) / r.height) * 2 - 1) * -7}deg`);
  });
  card.addEventListener("pointerleave", () => {
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  });
}

// ----------------------------------------------------------------- download: the real files, your system first
const ua = navigator.userAgent;
const os = /Android/i.test(ua) ? "android" : /iPhone|iPad/i.test(ua) ? "web" : /Windows/i.test(ua) ? "windows" : /Linux/i.test(ua) ? "linux" : "web";
document.querySelector(`.plat[data-os="${os}"]`)?.classList.add("mine");
const OS_LABEL = { windows: "Télécharger pour Windows", linux: "Télécharger pour Linux", android: "Android : bientôt", web: "Télécharger l'app" };
$("#dlcta").textContent = OS_LABEL[os];
fetch("/updates/latest.json")
  .then((r) => (r.ok ? r.json() : null))
  .then((m) => {
    if (!m) return;
    const date = new Date(m.pub_date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
    $("#ver").textContent = `Version ${m.version}, du ${date}. Gratuit, sans publicité. Tes parties restent à toi.`;
    for (const [key, os] of [["windows-x86_64", "windows"], ["linux-x86_64", "linux"]]) {
      const p = m.platforms?.[key];
      const a = document.querySelector(`.plat[data-os="${os}"]`);
      if (p && a) {
        a.href = new URL(p.url).pathname;
        if (p.size) a.querySelector(".mono").textContent += ` · ${Math.round(p.size / 1048576)} Mo`;
      }
    }
  })
  .catch(() => {});
