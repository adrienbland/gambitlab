import { OPERA, PUZZLE_FEN, STYLE_FEN, STYLE_MOVES } from "./game.js";

const $ = (id) => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const START = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";
const ROLE = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
const ROLE_FR = { p: "Le pion", n: "Le cavalier", b: "Le fou", r: "La tour", q: "La dame", k: "Le roi" };
const at = (sq) => [sq.charCodeAt(0) - 97, 8 - Number(sq[1])];
const place = (sq) => `translate(${at(sq)[0] * 100}%, ${at(sq)[1] * 100}%)`;
const svgEl = (tag, attrs) => {
  const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  return e;
};

class Board {
  constructor(root) {
    this.root = root;
    this.load(START);
  }
  load(fen) {
    this.root.querySelectorAll("img, div.sq, svg").forEach((e) => e.remove());
    this.pieces = new Map();
    this.marks = [];
    fen.split(" ")[0].split("/").forEach((line, r) => {
      let f = 0;
      for (const ch of line) {
        if (/\d/.test(ch)) f += Number(ch);
        else this.add(ch, String.fromCharCode(97 + f++) + (8 - r));
      }
    });
  }
  add(ch, sq) {
    const img = document.createElement("img");
    img.src = `/site/pieces/${ch === ch.toUpperCase() ? "white" : "black"}-${ROLE[ch.toLowerCase()]}.svg`;
    img.alt = "";
    img.dataset.piece = ch;
    img.style.transform = place(sq);
    this.root.append(img);
    this.pieces.set(sq, img);
  }
  mark(...squares) {
    this.marks.forEach((m) => m.remove());
    this.marks = squares.map((sq) => {
      const d = document.createElement("div");
      d.className = "sq hl";
      d.style.transform = place(sq);
      this.root.append(d);
      return d;
    });
  }
  move(uci) {
    const from = uci.slice(0, 2);
    let to = uci.slice(2, 4);
    const img = this.pieces.get(from);
    // Castling may be written king onto its own rook (e1a1): the king goes to c1 or g1
    const onRook = this.pieces.get(to);
    if (img.dataset.piece.toLowerCase() === "k" && onRook && onRook.dataset.piece === (img.dataset.piece === "K" ? "R" : "r")) {
      to = (at(to)[0] > at(from)[0] ? "g" : "c") + to[1];
    }
    const taken = this.pieces.get(to);
    if (taken) {
      taken.classList.add("gone");
      setTimeout(() => taken.remove(), 400);
    }
    this.pieces.delete(from);
    this.pieces.set(to, img);
    // A knight jumps over the pieces instead of sliding through them
    if (img.dataset.piece.toLowerCase() === "n") hop(img);
    img.style.transform = place(to);
    if (img.dataset.piece.toLowerCase() === "k" && Math.abs(at(from)[0] - at(to)[0]) === 2) {
      const short = at(to)[0] === 6;
      const rookFrom = (short ? "h" : "a") + to[1];
      const rookTo = (short ? "f" : "d") + to[1];
      const rook = this.pieces.get(rookFrom);
      this.pieces.delete(rookFrom);
      this.pieces.set(rookTo, rook);
      // Castling: the king goes first, then the rook jumps over it (sliding, they crossed and the
      // king seemed to take the rook)
      setTimeout(() => {
        hop(rook);
        rook.style.transform = place(rookTo);
      }, 260);
    }
    this.mark(from, to);
  }
  arrow(uci) {
    this.root.querySelector("svg")?.remove();
    const [x1, y1] = at(uci.slice(0, 2)).map((n) => n + 0.5);
    const [x2, y2] = at(uci.slice(2, 4)).map((n) => n + 0.5);
    const len = Math.hypot(x2 - x1, y2 - y1);
    const [dx, dy] = [(x2 - x1) / len, (y2 - y1) / len];
    const svg = svgEl("svg", { viewBox: "0 0 8 8", opacity: ".85" });
    svg.append(
      svgEl("line", { x1, y1, x2: x2 - dx * 0.4, y2: y2 - dy * 0.4, stroke: "#f5a524", "stroke-width": ".17", "stroke-linecap": "round" }),
      svgEl("polygon", {
        points: [[x2, y2], [x2 - dx * 0.45 - dy * 0.24, y2 - dy * 0.45 + dx * 0.24], [x2 - dx * 0.45 + dy * 0.24, y2 - dy * 0.45 - dx * 0.24]].join(" "),
        fill: "#f5a524",
      }),
    );
    this.root.append(svg);
  }
}

/** Lifts a piece for the length of its move, so it passes over the others */
function hop(img) {
  img.classList.remove("hop");
  void img.offsetWidth;
  img.classList.add("hop");
  setTimeout(() => img.classList.remove("hop"), 600);
}

document.documentElement.classList.add("js");
const seen = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), seen.unobserve(e.target))),
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((e) => seen.observe(e));
const swap = (el, text) => {
  el.textContent = text;
  el.classList.remove("fade");
  void el.offsetWidth;
  el.classList.add("fade");
};

// Hero: Morphy's game, paused off screen, on demand, or when motion is unwanted
{
  const board = new Board($("heroBoard"));
  let ply = 0;
  let playing = !calm;
  let visible = true;
  const step = () => {
    if (ply >= OPERA.length) {
      ply = 0;
      board.load(START);
      swap($("heroMove"), "Morphy, Paris, 1858");
      $("heroWords").textContent = "position équilibrée";
      $("heroEval").style.height = "50%";
      return;
    }
    const [uci, text, win, words] = OPERA[ply++];
    board.move(uci);
    swap($("heroMove"), text);
    $("heroWords").textContent = words;
    $("heroEval").style.height = `${win}%`;
  };
  if (calm) OPERA.forEach(step);
  const label = () => {
    $("heroToggle").textContent = playing ? "Pause" : "Lecture";
    $("heroToggle").setAttribute("aria-label", playing ? "Mettre en pause" : "Lire la partie");
  };
  label();
  $("heroToggle").addEventListener("click", () => {
    playing = !playing;
    label();
  });
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe($("heroBoard"));
  setInterval(() => playing && visible && !document.hidden && step(), 1700);
}

// Notation versus words
{
  const pairs = [
    ["16. Qb8+!!", "La dame b3 va en b8 avec échec"],
    ["13. Rxd7", "La tour d1 prend le cavalier en d7"],
    ["12. O-O-O", "Grand roque"],
    ["17. Rd8#", "La tour d1 va en d8 : échec et mat"],
  ];
  let i = 0;
  const next = () => {
    swap($("sanText"), pairs[i][0]);
    swap($("humanText"), pairs[i][1]);
    i = (i + 1) % pairs.length;
  };
  next();
  if (!calm) setInterval(next, 3600);
}

// Seven styles, one position
{
  const names = { human_balanced: "Équilibré", aggressive: "Agressif", defensive: "Défensif", tricky: "Piégeur", positional: "Positionnel", grinder: "Finaliste", chaotic: "Chaotique" };
  const board = new Board($("styleBoard"));
  const pick = (id) => {
    const [uci, text] = STYLE_MOVES[id];
    board.load(STYLE_FEN);
    board.arrow(uci);
    swap($("styleMove"), text);
    for (const b of $("styleChips").children) b.setAttribute("aria-pressed", String(b.dataset.id === id));
  };
  for (const [id, name] of Object.entries(names)) {
    const b = document.createElement("button");
    b.textContent = name;
    b.dataset.id = id;
    b.addEventListener("click", () => pick(id));
    $("styleChips").append(b);
  }
  pick("aggressive");
}

// Mate in two
{
  const root = $("puzzleBoard");
  const board = new Board(root);
  const squares = new Map();
  const solution = ["b3b8", "d1d8"];
  let stage = 0;
  let picked = null;
  let busy = false;
  const say = (t) => swap($("puzzleText"), t);
  const select = (sq) => {
    picked = sq;
    squares.forEach((b, s) => b.classList.toggle("hl", s === sq));
  };
  const label = () =>
    squares.forEach((b, sq) => {
      const p = board.pieces.get(sq)?.dataset.piece;
      b.setAttribute("aria-label", p ? `${ROLE_FR[p.toLowerCase()]} ${p === p.toUpperCase() ? "blanc" : "noir"} en ${sq}` : sq);
    });
  const reset = () => {
    stage = 0;
    busy = false;
    board.load(PUZZLE_FEN);
    select(null);
    label();
    say("Indice : le plus beau coup coûte cher.");
  };
  const tap = (sq) => {
    if (busy || stage >= solution.length) return;
    const piece = board.pieces.get(sq)?.dataset.piece;
    if (piece && piece === piece.toUpperCase()) return select(sq === picked ? null : sq);
    if (!picked) return;
    const tried = picked + sq;
    select(null);
    if (tried !== solution[stage]) {
      root.classList.remove("shake");
      void root.offsetWidth;
      root.classList.add("shake");
      return say("Pas celui-là. Cherche un échec que les Noirs ne peuvent pas ignorer.");
    }
    board.move(tried);
    stage++;
    if (stage === solution.length) {
      label();
      return say("Échec et mat. Exactement le coup de Morphy.");
    }
    say("Magnifique, la dame est offerte ! Le cavalier est obligé de la prendre.");
    busy = true;
    setTimeout(() => {
      board.move("d7b8");
      busy = false;
      label();
      say("Et maintenant ? Il reste un coup.");
    }, 1300);
  };
  for (let r = 8; r >= 1; r--) {
    for (const f of "abcdefgh") {
      const b = document.createElement("button");
      b.className = "sq";
      b.style.setProperty("--at", place(f + r));
      b.addEventListener("click", () => tap(f + r));
      squares.set(f + r, b);
      root.append(b);
    }
  }
  reset();
  $("puzzleReset").addEventListener("click", reset);
  $("puzzleHint").addEventListener("click", () => {
    if (stage >= solution.length || busy) return;
    select(solution[stage].slice(0, 2));
    say(stage === 0 ? "Tout commence avec la dame." : "La tour a le champ libre.");
  });
}

// Bring the visitor's system first
{
  const os = /Windows/i.test(navigator.userAgent) ? "windows" : /Linux/i.test(navigator.userAgent) && !/Android/i.test(navigator.userAgent) ? "linux" : "";
  const mine = document.querySelector(`.dl[data-platform="${os}"]`);
  if (mine) {
    mine.classList.add("mine");
    mine.parentElement.prepend(mine);
    const cta = document.querySelector("[data-download]");
    cta.textContent = os === "windows" ? "Télécharger pour Windows" : "Télécharger pour Linux";
    // The button of the top bar downloads the installer for this system directly
    const top = document.querySelector("[data-download-top]");
    const file = mine.querySelector("a.btn");
    if (top && file) {
      top.href = file.getAttribute("href");
      top.textContent = os === "windows" ? "Télécharger pour Windows" : "Télécharger pour Linux";
    }
  }
}
