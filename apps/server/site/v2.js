// GambitLab site, redesign prototype (/v2). The 3D scene (Three.js) lives in v2-scene.js,
// built from site-src; this file drives the text around it and the rest of the page.
import { startScene } from "./v2-scene.js";

const $ = (s, r = document) => r.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const scene = $("#scene");
const pin = $(".pin", scene);
const say = $("#say");
const caps = [...document.querySelectorAll(".cap")];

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

startScene({
  canvas: $("#gl"),
  scene,
  pin,
  onPly: (ply) => {
    const [move, why] = ply > 0 ? WHY[ply - 1].split(" — ") : ["", ""];
    say.innerHTML = ply > 0 ? `<small>Le coach · ${move}</small>${why}` : "";
    say.classList.toggle("on", ply > 0);
  },
});

// Captions follow the scroll through the scene
let capOn = -1;
function captions() {
  const r = scene.getBoundingClientRect();
  const p = Math.min(1, Math.max(0, -r.top / (scene.offsetHeight - innerHeight)));
  const cap = p < 0.12 ? 0 : p < 0.55 ? 1 : 2;
  if (cap !== capOn) {
    caps.forEach((c, i) => c.classList.toggle("on", i === cap));
    capOn = cap;
  }
}
addEventListener("scroll", captions, { passive: true });
captions();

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
