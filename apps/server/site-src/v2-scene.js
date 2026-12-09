// GambitLab site v2: the 3D scene (Three.js, bundled by scripts/build-site.mjs into site/v2-scene.js).
// The logo's bishop (half ivory, half ink, red slit) stands in a ring of lacquered keycaps, chrome
// chains cross the scene. Scrolling lays the keycaps down into a board, real 3D pieces drop onto
// their squares and Morphy's Opera Game plays, the coach saying why at each move.
import {
  ACESFilmicToneMapping,
  CanvasTexture,
  Color,
  DirectionalLight,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  LatheGeometry,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Raycaster,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  BoxGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const step = (a, b, v) => ease(clamp((v - a) / (b - a)));
const lerp = MathUtils.lerp;

export function startScene({ canvas, scene: sceneEl, pin, onPly }) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    pin.classList.add("no3d");
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new PerspectiveCamera(32, 1, 0.1, 200);
  // A key light from the top left gives the pieces their relief; the room light fills the rest
  const key = new DirectionalLight(0xfff4e6, 1.25);
  key.position.set(-6, 10, 8);
  const rim = new DirectionalLight(0xd7263d, 1.2);
  rim.position.set(7, 3, -6);
  scene.add(key, rim);

  // ------------------------------------------------------------------ materials
  const lacquer = (color, rough = 0.32) =>
    new MeshPhysicalMaterial({ color, roughness: rough, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12 });
  const IVORY = 0xf2ede3;
  const INK = 0x141417;
  const RED = 0xd7263d;
  // Pieces a shade darker than the squares, so their relief shows
  const ivory = lacquer(0xe6dece, 0.42);
  const ink = lacquer(INK, 0.28);
  const red = lacquer(RED, 0.3);
  const chrome = new MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.08 });

  // ------------------------------------------------------------------ pieces, turned and extruded
  const prof = (pts) => pts.map(([r, y]) => new Vector2(r, y));
  const BASE = [[0, 0], [0.36, 0], [0.37, 0.05], [0.33, 0.09], [0.27, 0.12], [0.24, 0.15]];
  const PROFILES = {
    pawn: [...BASE, [0.17, 0.2], [0.13, 0.38], [0.12, 0.45], [0.2, 0.48], [0.2, 0.52], [0.11, 0.55], [0.16, 0.6], [0.18, 0.68], [0.16, 0.76], [0.1, 0.81], [0, 0.82]],
    rook: [...BASE, [0.22, 0.2], [0.19, 0.5], [0.26, 0.55], [0.26, 0.72], [0.2, 0.72], [0.2, 0.66], [0, 0.66]],
    bishop: [...BASE, [0.19, 0.2], [0.13, 0.46], [0.11, 0.52], [0.2, 0.55], [0.2, 0.59], [0.12, 0.61], [0.17, 0.68], [0.19, 0.78], [0.16, 0.88], [0.1, 0.95], [0.05, 0.98], [0.07, 1.02], [0.05, 1.06], [0, 1.07]],
    queen: [...BASE, [0.2, 0.2], [0.13, 0.52], [0.12, 0.62], [0.22, 0.65], [0.22, 0.7], [0.13, 0.72], [0.17, 0.8], [0.24, 0.94], [0.18, 0.96], [0.08, 1.02], [0, 1.03]],
    king: [...BASE, [0.21, 0.2], [0.14, 0.55], [0.13, 0.66], [0.23, 0.69], [0.23, 0.74], [0.14, 0.76], [0.18, 0.86], [0.2, 0.98], [0.12, 1.02], [0, 1.02]],
  };
  const lathe = (pts, phiStart = 0, phiLen = Math.PI * 2) => new LatheGeometry(prof(pts), 72, phiStart, phiLen);
  const GEO = {};
  for (const [k, p] of Object.entries(PROFILES)) GEO[k] = lathe(p);

  // The knight: the site's SVG outline, extruded and bevelled
  const KNIGHT_SVG = `<svg xmlns="http://www.w3.org/2000/svg"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/></svg>`;
  const shapes = new SVGLoader().parse(KNIGHT_SVG).paths.flatMap((p) => SVGLoader.createShapes(p));
  const knightGeo = new ExtrudeGeometry(shapes, { depth: 13, bevelEnabled: true, bevelThickness: 2.2, bevelSize: 1.4, bevelSegments: 5, curveSegments: 24 });
  knightGeo.center();
    // Flipped upright (SVG y goes down): flip z too, so the faces still point outward
  knightGeo.scale(0.026, -0.026, -0.026);
  knightGeo.computeBoundingBox();
  knightGeo.translate(0, -knightGeo.boundingBox.min.y + 0.12, 0);
  const knightBase = lathe([[0, 0], [0.34, 0], [0.35, 0.05], [0.31, 0.09], [0.26, 0.12], [0, 0.12]]);

  function piece(role, white) {
    const mat = white ? ivory : ink;
    const g = new Group();
    if (role === "knight") {
      g.add(new Mesh(knightBase, mat));
      const k = new Mesh(knightGeo, mat);
      // Three quarters toward the camera: the head shows, and so does its thickness
      k.rotation.y = white ? -0.55 : Math.PI + 0.55;
      g.add(k);
    } else {
      g.add(new Mesh(GEO[role], mat));
    }
    if (role === "rook")
      for (let i = 0; i < 4; i++) {
        const m = new Mesh(new BoxGeometry(0.13, 0.1, 0.1), mat);
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        m.position.set(Math.cos(a) * 0.21, 0.76, Math.sin(a) * 0.21);
        m.rotation.y = -a;
        g.add(m);
      }
    if (role === "queen")
      for (let i = 0; i < 8; i++) {
        const m = new Mesh(new SphereGeometry(0.04, 16, 12), mat);
        const a = (i / 8) * Math.PI * 2;
        m.position.set(Math.cos(a) * 0.22, 0.97, Math.sin(a) * 0.22);
        g.add(m);
      }
    if (role === "king") {
      const v = new Mesh(new BoxGeometry(0.06, 0.22, 0.06), mat);
      v.position.y = 1.12;
      const h = new Mesh(new BoxGeometry(0.17, 0.06, 0.06), mat);
      h.position.y = 1.14;
      g.add(v, h);
    }
    if (role === "bishop") {
      // The mitre's slit, as on the logo
      const s = new Mesh(new BoxGeometry(0.15, 0.03, 0.06), white ? ink : red);
      s.position.set(0, 0.8, 0.155);
      s.rotation.z = -0.75;
      g.add(s);
    }
    return g;
  }

  // ------------------------------------------------------------------ the logo's bishop, big
  const hero = new Group();
  const bProfile = PROFILES.bishop;
  const leftHalf = new Mesh(lathe(bProfile, Math.PI, Math.PI), ivory);
  const rightHalf = new Mesh(lathe(bProfile, 0, Math.PI), ink);
  const slit = new Mesh(new BoxGeometry(0.15, 0.028, 0.06), red);
  slit.position.set(0, 0.8, 0.158);
  slit.rotation.z = -0.75;
  const collar = new Mesh(new TorusGeometry(0.205, 0.018, 20, 80), chrome);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.57;
  const foot = new Mesh(new TorusGeometry(0.36, 0.02, 20, 90), chrome);
  foot.rotation.x = Math.PI / 2;
  foot.position.y = 0.025;
  hero.add(leftHalf, rightHalf, slit, collar, foot);
  hero.scale.setScalar(5);
  hero.position.y = -2.6;
  scene.add(hero);

  // ------------------------------------------------------------------ keycaps
  const ICONS = ["knight", "bishop", "queen", "rook", "king", "pawn"];
  const iconTex = {};
  function iconTexture(role, light) {
    const key = role + light;
    if (iconTex[key]) return iconTex[key];
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const tex = new CanvasTexture(c);
    tex.colorSpace = SRGBColorSpace;
    tex.anisotropy = 8;
    const img = new Image();
    img.onload = () => {
      const x = c.getContext("2d");
      x.filter = light ? "none" : "invert(1)";
      x.drawImage(img, 40, 40, 176, 176);
      tex.needsUpdate = true;
    };
    img.src = `/site/pieces/black-${role}.svg`;
    return (iconTex[key] = tex);
  }
  const capGeo = new RoundedBoxGeometry(0.92, 0.92, 0.42, 5, 0.13);
  const iconGeo = new PlaneGeometry(0.62, 0.62);
  const board = new Group();
  scene.add(board);
  const caps = [];
  for (let i = 0; i < 64; i++) {
    const f = i % 8;
    const r = Math.floor(i / 8);
    const kind = i % 5 === 0 || i % 7 === 3 ? RED : i % 4 === 1 ? INK : IVORY;
    const mat = lacquer(kind, 0.3);
    const mesh = new Mesh(capGeo, mat);
    const g = new Group();
    g.add(mesh);
    let icon = null;
    if (i % 3 === 0) {
      icon = new Mesh(iconGeo, new MeshBasicMaterial({ map: iconTexture(ICONS[i % 6], kind === IVORY), transparent: true, depthWrite: false }));
      icon.position.z = 0.212;
      g.add(icon);
    }
    board.add(g);
    caps.push({ g, mat, icon, f, r, ring: new Color(kind), sq: new Color((f + r) % 2 === 0 ? 0x26262b : 0xe4dccb), row: i < 32 ? 0 : 1, k: i % 32, flip: 0, flipTo: 0, delay: ((i * 37) % 64) / 64, glow: 0 });
  }

  // ------------------------------------------------------------------ chrome chains
  const linkGeo = new TorusGeometry(0.3, 0.06, 20, 48);
  linkGeo.scale(1.45, 1, 1);
  const chains = [];
  for (const [y, z, tilt, n] of [[0.6, -4.5, 0.42, 22], [-2.9, 3.2, -0.3, 14]]) {
    const c = new Group();
    for (let i = 0; i < n; i++) {
      const l = new Mesh(linkGeo, chrome);
      l.position.x = (i - n / 2) * 0.68;
      l.rotation.x = i % 2 ? Math.PI / 2 : 0;
      c.add(l);
    }
    c.position.set(0, y, z);
    c.rotation.z = tilt;
    c.rotation.y = 0.18;
    scene.add(c);
    chains.push(c);
  }

  // ------------------------------------------------------------------ the game
  const FILES = "abcdefgh";
  const START = {};
  "rook knight bishop queen king bishop knight rook".split(" ").forEach((role, f) => {
    START[`${FILES[f]}1`] = ["w", role];
    START[`${FILES[f]}8`] = ["b", role];
    START[`${FILES[f]}2`] = ["w", "pawn"];
    START[`${FILES[f]}7`] = ["b", "pawn"];
  });
  const pieces = Object.entries(START).map(([sq, [c, role]], i) => {
    const g = piece(role, c === "w");
    g.visible = false;
    scene.add(g);
    return { g, home: sq, sq, gone: false, i, x: 0, z: 0, y: 0 };
  });
  const MOVES = "e2e4 e7e5 g1f3 d7d6 d2d4 c8g4 d4e5 g4f3 d1f3 d6e5 f1c4 g8f6 f3b3 d8e7 b1c3 c7c6 c1g5 b7b5 c3b5 c6b5 c4b5 b8d7 e1c1 a8d8 d1d7 d8d7 h1d1 e7e6 b5d7 f6d7 b3b8 d7b8 d1d8".split(" ");
  let lastMove = null;
  function setPly(ply) {
    const at = new Map(pieces.map((p) => [p.home, p]));
    for (const p of pieces) {
      p.sq = p.home;
      p.gone = false;
    }
    lastMove = null;
    for (let n = 0; n < ply; n++) {
      const m = MOVES[n];
      const from = m.slice(0, 2);
      const to = m.slice(2, 4);
      const p = at.get(from);
      const victim = at.get(to);
      if (victim) victim.gone = true;
      at.delete(from);
      at.set(to, p);
      p.sq = to;
      if (m === "e1c1") {
        const rook = at.get("a1");
        at.delete("a1");
        at.set("d1", rook);
        rook.sq = "d1";
      }
      lastMove = [from, to];
    }
  }
  const sqPos = (sq) => [FILES.indexOf(sq[0]) - 3.5, 3.5 - (Number(sq[1]) - 1)];

  // ------------------------------------------------------------------ pointer, clicks
  const pointer = new Vector2();
  let mx = 0;
  let my = 0;
  let sx = 0;
  let sy = 0;
  addEventListener("pointermove", (e) => {
    mx = (e.clientX / innerWidth) * 2 - 1;
    my = (e.clientY / innerHeight) * 2 - 1;
  });
  const ray = new Raycaster();
  canvas.addEventListener("click", (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObjects(caps.map((c) => c.g.children[0]))[0];
    const cap = hit && caps.find((c) => c.g.children[0] === hit.object);
    if (cap) cap.flipTo = cap.flipTo ? 0 : 1;
  });

  // ------------------------------------------------------------------ layout
  let wide = true;
  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    wide = w / h > 1.1;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  // ------------------------------------------------------------------ frame
  let spin = 0;
  let last = performance.now();
  let shownPly = -1;
  const tmp = new Vector3();
  function frame(now) {
    const dt = Math.min(50, now - last) / 1000;
    last = now;
    const rect = sceneEl.getBoundingClientRect();
    const p = clamp(-rect.top / (sceneEl.offsetHeight - innerHeight));
    const visible = rect.bottom > 0 && rect.top < innerHeight;
    pin.style.setProperty("--fade", (1 - step(0.02, 0.16, p)).toFixed(3));
    pin.style.setProperty("--m", step(0.1, 0.46, p).toFixed(3));
    if (!visible) return requestAnimationFrame(frame);
    const m = step(0.1, 0.46, p);
    sx += (mx - sx) * 0.05;
    sy += (my - sy) * 0.05;
    if (!reduce) spin += dt * 0.16 * (1 - m);

    // Camera: in front of the ring (to the right of the text on wide screens), then above the board
    const side = wide ? 3.4 : 0;
    const ringY = wide ? 0 : -3.2;
    camera.position.set(lerp(-side + sx * 0.8, sx * 0.6 + (wide ? 2.2 : 0), m), lerp(ringY + 1.4 + (wide ? 0 : 5.2) - sy * 0.6, wide ? 15 : 23, m), lerp(wide ? 23 : 31, wide ? 13 : 17, m));
    tmp.set(lerp(-side, wide ? 2.2 : 0, m), lerp(ringY + (wide ? 0 : 5.2), 0.9, m), lerp(0, 1.4, m));
    camera.lookAt(tmp);
    if (!wide) camera.fov = lerp(42, 44, m);
    camera.updateProjectionMatrix();

    hero.position.set(0, lerp(-3.1 + ringY, -6, m), 0);
    hero.rotation.y = reduce ? 0 : Math.sin(now / 2600) * 0.22 + sx * 0.3;
    hero.scale.setScalar(5 * (1 - m * 0.6));
    hero.visible = m < 0.98;

    for (const ch of chains) {
      ch.position.x = reduce ? 0 : Math.sin(now / 5000 + ch.position.y) * 0.8;
      ch.children.forEach((l, i) => (l.rotation.y = Math.sin(now / 900 + i * 0.5) * 0.15));
      ch.visible = m < 0.95;
      ch.scale.setScalar(1 - m * 0.4);
    }

    const R = 4.3;
    const TX = 0.38;
    const TZ = -0.14;
    for (const c of caps) {
      c.flip += (c.flipTo - c.flip) * 0.12;
      const a = c.k * ((Math.PI * 2) / 32) + spin + c.row * (Math.PI / 32);
      const mi = ease(clamp(m * 1.5 - c.delay * 0.5));
      // A tilted orbit around the bishop's waist
      const ox = Math.sin(a) * R;
      const oy = (c.row - 0.5) * 0.82;
      const oz = Math.cos(a) * R;
      const y1 = oy * Math.cos(TX) - oz * Math.sin(TX);
      const z1 = oy * Math.sin(TX) + oz * Math.cos(TX);
      const ringPos = [ox * Math.cos(TZ) - y1 * Math.sin(TZ), ringY - 0.4 + ox * Math.sin(TZ) + y1 * Math.cos(TZ), z1];
      const [bx, bz] = [c.f - 3.5, 3.5 - c.r];
      c.g.position.set(lerp(ringPos[0], bx, mi), lerp(ringPos[1], -0.21, mi), lerp(ringPos[2], bz, mi));
      // Ring: facing out, tilted with the ring. Board: lying flat, face up
      c.g.rotation.set(lerp(-TX, -Math.PI / 2, mi), lerp(a + c.flip * Math.PI, 0, mi), lerp(TZ, 0, mi), "YXZ");
      c.g.scale.setScalar(lerp(0.74, 1, mi));
      const tint = clamp((mi - 0.75) * 4);
      c.mat.color.copy(c.ring).lerp(c.sq, tint);
      const sqName = `${FILES[c.f]}${c.r + 1}`;
      const want = lastMove && (sqName === lastMove[0] || sqName === lastMove[1]) ? 1 : 0;
      c.glow += (want - c.glow) * 0.15;
      if (c.glow > 0.01) c.mat.color.lerp(new Color(RED), c.glow * 0.75);
      if (c.icon) c.icon.material.opacity = 1 - tint;
    }
    board.rotation.y = lerp(0, sx * 0.08, m);

    // Pieces drop once the board is down; the game follows the scroll
    const drop = step(0.44, 0.54, p);
    const ply = Math.round(clamp((p - 0.56) / 0.4) * MOVES.length);
    if (ply !== shownPly) {
      setPly(ply);
      shownPly = ply;
      onPly(ply);
    }
    for (const pc of pieces) {
      const d = clamp(drop * 1.8 - (pc.i % 16) * 0.05);
      pc.g.visible = d > 0.001 && pc.y > 0.001;
      const [tx, tz] = sqPos(pc.sq);
      pc.x += (tx - pc.x) * (shownPly > 0 ? 0.14 : 1);
      pc.z += (tz - pc.z) * (shownPly > 0 ? 0.14 : 1);
      const hop = Math.hypot(tx - pc.x, tz - pc.z);
      const target = pc.gone ? 0 : 1;
      pc.y += (target - pc.y) * 0.35;
      if (pc.gone && pc.y < 0.08) pc.y = 0;
      pc.g.position.set(pc.x, (1 - ease(d)) * 6 + Math.min(hop, 1) * 0.6, pc.z);
      pc.g.scale.setScalar(Math.max(0.001, pc.y) * 0.9);
      pc.g.rotation.y = board.rotation.y;
    }
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
