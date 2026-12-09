// GambitLab site, redesign prototype (/v2). No library: CSS 3D driven by the scroll.
// The ring of 64 squares turns around a chrome knight; scrolling lays the squares down into a
// board, the pieces drop in and Morphy's Opera Game (Paris, 1858) plays, one sentence per move.

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;
const step = (a, b, v) => ease(clamp((v - a) / (b - a)));

const scene = $("#scene");
const pin = $(".pin", scene);
const orbit = $("#orbit");
const boardEl = $("#board");
const chrome = $("#chrome");
const say = $("#say");
const caps = [...document.querySelectorAll(".cap")];

// ----------------------------------------------------------------- the squares
const FILES = "abcdefgh";
const ROLES = ["king", "queen", "rook", "bishop", "knight", "pawn"];
const slab = document.createElement("div");
slab.className = "slab";
orbit.append(slab);
const tiles = [];
for (let i = 0; i < 64; i++) {
  const f = i % 8;
  const r = Math.floor(i / 8);
  const el = document.createElement("div");
  // Ring colours: mostly ivory, red and ink in a loose rhythm, a piece on one square in three
  const kind = i % 5 === 0 || i % 7 === 3 ? "red" : i % 4 === 1 ? "dk" : "iv";
  el.className = `tile ${kind}`;
  el.style.setProperty("--sq", (f + r) % 2 === 0 ? "var(--sq-d)" : "var(--sq-l)");
  const icon = i % 3 === 0 ? `<img src="/site/pieces/black-${ROLES[i % 6]}.svg" alt="">` : "";
  el.innerHTML = `<div class="f">${icon}</div><div class="b">${FILES[f]}${r + 1}</div>`;
  const t = { el, f, r, row: i < 32 ? 0 : 1, k: i % 32, flip: 0, flipTo: 0, delay: ((i * 37) % 64) / 64 };
  el.addEventListener("click", () => {
    t.flipTo = t.flipTo ? 0 : 1;
  });
  tiles.push(t);
  orbit.append(el);
}

// ----------------------------------------------------------------- the pieces and the game
const START = {
  a1: "white-rook", b1: "white-knight", c1: "white-bishop", d1: "white-queen", e1: "white-king", f1: "white-bishop", g1: "white-knight", h1: "white-rook",
  a8: "black-rook", b8: "black-knight", c8: "black-bishop", d8: "black-queen", e8: "black-king", f8: "black-bishop", g8: "black-knight", h8: "black-rook",
};
for (const f of FILES) {
  START[`${f}2`] = "white-pawn";
  START[`${f}7`] = "black-pawn";
}
const pieces = Object.entries(START).map(([sq, name], i) => {
  const el = document.createElement("div");
  el.className = "piece";
  el.innerHTML = `<img src="/site/pieces/${name}.svg" alt="">`;
  orbit.append(el);
  return { el, home: sq, sq, gone: false, i };
});

// Morphy against the Duke of Brunswick and Count Isouard, at the Paris opera
const MOVES = "e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8".split(" ");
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
function positionAt(ply) {
  const pos = new Map(pieces.map((p) => [p.home, p]));
  for (const p of pieces) {
    p.sq = p.home;
    p.gone = false;
  }
  let text = "";
  let last = null;
  for (let n = 0; n < ply; n++) {
    const m = MOVES[n];
    const from = m.slice(0, 2);
    const to = m.slice(2, 4);
    const p = pos.get(from);
    const victim = pos.get(to);
    if (victim) victim.gone = true;
    pos.delete(from);
    pos.set(to, p);
    p.sq = to;
    // Long castling: the rook jumps too
    if (m === "e1c1") {
      const rook = pos.get("a1");
      pos.delete("a1");
      pos.set("d1", rook);
      rook.sq = "d1";
    }
    text = WHY[n];
    last = [from, to];
  }
  // The squares of the last move turn red, as in the app
  for (const t of tiles) t.el.classList.toggle("lastmove", !!last && (`${FILES[t.f]}${t.r + 1}` === last[0] || `${FILES[t.f]}${t.r + 1}` === last[1]));
  return text;
}

// ----------------------------------------------------------------- sizes
let S = 52;
let R = 290;
function measure() {
  pin.style.setProperty("--side", innerWidth > 820 ? "12" : "0");
  S = Math.round(clamp(Math.min(innerWidth / 13, innerHeight / 11), 30, 58));
  R = (32 * S * 1.12) / (2 * Math.PI);
  scene.style.setProperty("--size", `${S}px`);
}
// The giant wordmarks fill the width exactly, whatever the font and the screen
function fit() {
  for (const el of document.querySelectorAll(".wordmark, .huge")) {
    el.style.fontSize = "100px";
    const range = document.createRange();
    range.selectNodeContents(el);
    const natural = range.getBoundingClientRect().width || 1;
    const room = (el.parentElement?.clientWidth ?? innerWidth) * 0.97;
    el.style.fontSize = `${Math.floor((100 * room) / natural)}px`;
  }
}
measure();
fit();
document.fonts?.ready.then(fit);
addEventListener("resize", () => {
  measure();
  fit();
});

// ----------------------------------------------------------------- pointer
let mx = 0;
let my = 0;
let sx = 0;
let sy = 0;
addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  mx = (e.clientX / innerWidth) * 2 - 1;
  my = (e.clientY / innerHeight) * 2 - 1;
});

// ----------------------------------------------------------------- frame
let spin = 0;
let last = performance.now();
let shownPly = -1;
let capOn = -1;
function frame(now) {
  const dt = Math.min(64, now - last);
  last = now;
  const rect = scene.getBoundingClientRect();
  const p = clamp(-rect.top / (scene.offsetHeight - innerHeight));
  const m = step(0.1, 0.46, p);
  pin.style.setProperty("--m", m.toFixed(3));
  pin.style.setProperty("--fade", (1 - step(0.02, 0.16, p)).toFixed(3));

  sx += (mx - sx) * 0.06;
  sy += (my - sy) * 0.06;
  if (!reduce) spin += dt * 0.012 * (1 - m);

  // The whole thing: a tilted ring, then a board seen from above
  const orx = lerp(-13 + sy * 7, -56 + sy * 3, m);
  const ory = lerp(sx * 14, sx * 7 - 8 * m, m);
  const orz = lerp(7 - sx * 3, 0, m);
  orbit.style.transform = `translateY(${lerp(0, S * 1.2, m)}px) rotateX(${orx}deg) rotateY(${ory}deg) rotateZ(${orz}deg)`;
  // Under the squares, lying flat, a little below them
  slab.style.transform = `translate3d(0,${S * 0.2}px,0) rotateX(90deg)`;
  slab.style.setProperty("--m", step(0.3, 0.46, p).toFixed(3));
  chrome.style.setProperty("--spin", `${Math.sin(spin / 40) * 14}deg`);

  for (const t of tiles) {
    t.flip += (t.flipTo - t.flip) * 0.14;
    const a = t.k * (360 / 32) + spin + t.row * (180 / 32);
    const rad = (a * Math.PI) / 180;
    // Each square leaves the ring a little after or before its neighbours
    const mi = ease(clamp(m * 1.45 - t.delay * 0.45));
    const ringRy = ((((a + t.flip * 180) % 360) + 540) % 360) - 180;
    const x = lerp(R * Math.sin(rad), (t.f - 3.5) * S, mi);
    const y = lerp((t.row - 0.5) * S * 1.18 + Math.sin(rad * 2) * S * 0.18, 0, mi);
    const z = lerp(R * Math.cos(rad), (3.5 - t.r) * S, mi);
    const ry = lerp(ringRy, 0, mi);
    const rx = lerp(0, 90, mi);
    t.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateY(${ry.toFixed(1)}deg) rotateX(${rx.toFixed(1)}deg)`;
    t.el.style.setProperty("--m", mi.toFixed(3));
  }

  // Pieces drop in once the board is down, then the game follows the scroll
  const drop = step(0.44, 0.54, p);
  const ply = Math.round(clamp((p - 0.56) / 0.4) * MOVES.length);
  if (ply !== shownPly) {
    const text = positionAt(ply);
    shownPly = ply;
    const [move, why] = text.split(" — ");
    say.innerHTML = ply > 0 ? `<small>Le coach · ${move}</small>${why}` : "";
    say.classList.toggle("on", ply > 0);
  }
  for (const pc of pieces) {
    const f = FILES.indexOf(pc.sq[0]);
    const r = Number(pc.sq[1]) - 1;
    const d = clamp(drop * 1.6 - (pc.i % 16) * 0.04);
    const lift = (1 - d) * -S * 3;
    pc.el.style.transform = `translate3d(${(f - 3.5) * S}px,${lift}px,${(3.5 - r) * S}px) rotateY(${-ory}deg) rotateX(${56}deg)`;
    pc.el.style.opacity = pc.gone ? "0" : d.toFixed(2);
    pc.el.style.transformOrigin = "50% 100%";
  }

  const cap = p < 0.12 ? 0 : p < 0.55 ? 1 : 2;
  if (cap !== capOn) {
    caps.forEach((c, i) => c.classList.toggle("on", i === cap));
    capOn = cap;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// ----------------------------------------------------------------- the bar follows the colour under it
const bar = $("#bar");
const darks = [...document.querySelectorAll(".dark, .story, .foot")];
const links = [...document.querySelectorAll(".links a")];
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
