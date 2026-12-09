// GambitLab site v2: the 3D opening (Three.js, bundled by scripts/build-site.mjs into site/v2-scene.js).
// The logo's bishop (half ivory, half ink, red slit) stands in a tilted orbit of lacquered keycaps.
// Old-silver chains hang in loose curves around it and sway; one carries the logo's red drop.
// Scrolling splits the bishop along its seam onto a blood-red marble heart, then fades to ink.
import {
  ACESFilmicToneMapping,
  BufferGeometry,
  Float32BufferAttribute,
  CanvasTexture,
  CatmullRomCurve3,
  DirectionalLight,
  DoubleSide,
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
  PointLight,
  Quaternion,
  Raycaster,
  RepeatWrapping,
  Scene,
  Shape,
  ShapeGeometry,
  SRGBColorSpace,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const step = (a, b, v) => ease(clamp((v - a) / (b - a)));
const lerp = MathUtils.lerp;

export function startScene({ canvas, scene: sceneEl, pin }) {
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
  const key = new DirectionalLight(0xfff4e6, 1.25);
  key.position.set(-6, 10, 8);
  const rim = new DirectionalLight(0xd7263d, 1.8);
  rim.position.set(7, 3, -6);
  scene.add(key, rim);

  // ------------------------------------------------------------------ materials
  const lacquer = (color, rough = 0.32) =>
    new MeshPhysicalMaterial({ color, roughness: rough, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12 });
  const IVORY = 0xf2ede3;
  const INK = 0x141417;
  const RED = 0xd7263d;
  const red = lacquer(RED, 0.22);
  // The slit is red enamel set into the stone: deeper, glassier, a faint glow of its own
  const enamel = new MeshPhysicalMaterial({ color: 0xb3122a, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.02, emissive: 0x4a0710 });
  // The bishop is polished marble, not plastic: a white Calacatta half and a black Marquina half,
  // each with its own veins (drawn once, here, from noise), and a stone's uneven shine
  function marble({ seed, base, vein, haze, rough }) {
    const W = 512;
    const H = 1024;
    const hash = (x, y) => {
      const h = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
      return h - Math.floor(h);
    };
    const noise = (x, y) => {
      const xi = Math.floor(x);
      const yi = Math.floor(y);
      const xf = x - xi;
      const yf = y - yi;
      const u = xf * xf * (3 - 2 * xf);
      const v = yf * yf * (3 - 2 * yf);
      const a = lerp(hash(xi, yi), hash(xi + 1, yi), u);
      const b = lerp(hash(xi, yi + 1), hash(xi + 1, yi + 1), u);
      return lerp(a, b, v);
    };
    const fbm = (x, y) => {
      let t = 0;
      let amp = 0.5;
      for (let o = 0; o < 5; o++, x *= 2.03, y *= 2.03, amp *= 0.5) t += amp * noise(x, y);
      return t;
    };
    const col = document.createElement("canvas");
    const rgh = document.createElement("canvas");
    col.width = rgh.width = W;
    col.height = rgh.height = H;
    const cd = col.getContext("2d").createImageData(W, H);
    const rd = rgh.getContext("2d").createImageData(W, H);
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const nx = (x / W) * 2.2;
        const ny = (y / H) * 4.4;
        const warp = fbm(nx * 1.6, ny * 1.6);
        const t = (nx * 0.9 + ny * 0.55 + warp * 3.2) * 1.5;
        const line = (1 - Math.abs(Math.sin(t * Math.PI))) ** 38; // the sharp veins
        const soft = (1 - Math.abs(Math.sin(t * Math.PI))) ** 4 * 0.14; // their haze
        const cloud = (fbm(nx * 3 + 9, ny * 3) - 0.5) * haze;
        const m = Math.min(1, line + soft);
        const i = (y * W + x) * 4;
        for (let c = 0; c < 3; c++) cd.data[i + c] = Math.max(0, Math.min(255, lerp(base[c], vein[c], m) + cloud * 255));
        cd.data[i + 3] = 255;
        const r = Math.min(255, (rough + m * 0.18 + Math.abs(cloud) * 0.6) * 255);
        rd.data[i] = rd.data[i + 1] = rd.data[i + 2] = r;
        rd.data[i + 3] = 255;
      }
    col.getContext("2d").putImageData(cd, 0, 0);
    rgh.getContext("2d").putImageData(rd, 0, 0);
    const map = new CanvasTexture(col);
    map.colorSpace = SRGBColorSpace;
    map.anisotropy = 8;
    const roughnessMap = new CanvasTexture(rgh);
    roughnessMap.anisotropy = 8;
    return new MeshPhysicalMaterial({
      map,
      roughnessMap,
      roughness: 1,
      metalness: 0,
      clearcoat: 0.55,
      clearcoatRoughness: 0.06,
      specularIntensity: 0.6,
      envMapIntensity: 0.9,
    });
  }
  const ivory = marble({ seed: 1, base: [232, 226, 214], vein: [150, 142, 133], haze: 0.05, rough: 0.2 });
  const ink = marble({ seed: 2, base: [20, 19, 22], vein: [84, 76, 80], haze: 0.035, rough: 0.16 });
  // Collar and foot ring: the same old silver as the chains, so the piece reads as one set
  const chrome = new MeshPhysicalMaterial({ color: 0xa7a8ad, metalness: 1, roughness: 0.2, anisotropy: 0.6 });
  // Old silver for the chains: darker and a little worn; the red rim light catches it
  const iron = new MeshStandardMaterial({ color: 0x8f9198, metalness: 1, roughness: 0.24 });

  // ------------------------------------------------------------------ the logo's bishop
  // The profile is a few hand-placed points; a centripetal spline through them gives a smooth
  // silhouette (no facets when the camera dives in), sampled densely for the lathe
  const prof = (pts) =>
    new CatmullRomCurve3(pts.map(([r, y]) => new Vector3(r, y, 0)), false, "centripetal")
      .getSpacedPoints(420)
      .map((v) => new Vector2(Math.max(0, v.x), v.y));
  const lathe = (pts, phiStart = 0, phiLen = Math.PI * 2) => new LatheGeometry(prof(pts), 192, phiStart, phiLen);
  // Foot and stem by hand; the mitre (an egg that narrows to a neck) and the ball on top are
  // computed, so the head stays round however close the camera gets
  const mitreR = (y) => {
    const u = clamp((y - 0.61) / 0.34);
    return lerp(0.12, 0.045, u) + 0.112 * Math.sin(Math.PI * u) ** 0.85;
  };
  const MITRE = Array.from({ length: 48 }, (_, i) => [mitreR(0.61 + (0.34 * (i + 1)) / 48), 0.61 + (0.34 * (i + 1)) / 48]);
  const BALL = Array.from({ length: 24 }, (_, i) => {
    const a = -1.05 + ((Math.PI / 2 + 1.05) * (i + 1)) / 24;
    return [0.05 * Math.cos(a), 1.018 + 0.05 * Math.sin(a)];
  });
  const BISHOP = [[0, 0], [0.36, 0], [0.37, 0.05], [0.33, 0.09], [0.27, 0.12], [0.24, 0.15], [0.19, 0.2], [0.13, 0.46], [0.11, 0.52], [0.2, 0.55], [0.2, 0.59], [0.12, 0.61], ...MITRE, ...BALL];
  const hero = new Group();
  // The bishop is built as two closed halves (ivory at x<0, ink at x>0) so that scrolling can
  // split it along its seam, like the logo; each half has its share of the slit and of the rings,
  // and a red cut face: the heart that shows when it opens
  const ribbon = (t0, t1) => {
    // The red slit: a thin ribbon laid on the mitre's curve (upper left to lower right)
    const g = new BufferGeometry();
    const v = [];
    const N = 16;
    for (let i = 0; i <= N; i++) {
      const t = lerp(t0, t1, i / N);
      for (const side of [-1, 1]) {
        const y = 0.8 - 0.05 * t + side * 0.0105;
        const phi = 0.32 * t + side * 0.045;
        const r = mitreR(y) + 0.0025;
        v.push(r * Math.sin(phi), y, r * Math.cos(phi));
      }
    }
    const idx = [];
    for (let i = 0; i < N; i++) idx.push(2 * i, 2 * i + 2, 2 * i + 1, 2 * i + 1, 2 * i + 2, 2 * i + 3);
    g.setAttribute("position", new Float32BufferAttribute(v, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  };
  enamel.side = DoubleSide; // the ribbon is seen whatever its winding
  const halfRing = (radius, tube, y, sign) => {
    const g = new TorusGeometry(radius, tube, 32, 120, Math.PI);
    g.rotateZ((-sign * Math.PI) / 2).rotateX(Math.PI / 2);
    g.translate(0, y, 0);
    return g;
  };
  // The cut face: the profile mirrored, lying in the x = 0 plane
  const outline = prof(BISHOP);
  const cutShape = new Shape([
    ...outline.map((v) => new Vector2(v.x * 0.985, v.y)),
    ...outline.slice().reverse().map((v) => new Vector2(-v.x * 0.985, v.y)),
  ]);
  const cutGeo = new ShapeGeometry(cutShape, 1).rotateY(-Math.PI / 2);
  // Blood-red marble, veined like the rest, with a glow of its own as the piece opens
  const heart = marble({ seed: 3, base: [70, 6, 16], vein: [196, 58, 70], haze: 0.04, rough: 0.18 });
  for (const tex of [heart.map, heart.roughnessMap]) {
    tex.wrapS = tex.wrapT = RepeatWrapping;
    tex.repeat.set(1.4, 0.9);
  }
  heart.emissive.set(0xd7263d);
  heart.emissiveIntensity = 0;
  heart.side = DoubleSide;
  const halves = [-1, 1].map((sign) => {
    const g = new Group();
    g.add(
      new Mesh(sign < 0 ? lathe(BISHOP, Math.PI, Math.PI) : lathe(BISHOP, 0, Math.PI), sign < 0 ? ivory : ink),
      new Mesh(sign < 0 ? ribbon(-1, 0) : ribbon(0, 1), enamel),
      new Mesh(halfRing(0.205, 0.018, 0.57, sign), chrome),
      new Mesh(halfRing(0.36, 0.02, 0.025, sign), chrome),
      new Mesh(cutGeo, heart),
    );
    g.userData.sign = sign;
    hero.add(g);
    return g;
  });
  // The glow inside, which lights the cut faces, the keycaps and the chains as it opens
  const core = new PointLight(0xff2a44, 0, 0, 2);
  core.position.set(0, 0.62, 0.05);
  hero.add(core);
  hero.scale.setScalar(5);
  scene.add(hero);

  // ------------------------------------------------------------------ keycaps
  const ICONS = ["knight", "bishop", "queen", "rook", "king", "pawn"];
  const iconTex = {};
  function iconTexture(role, light) {
    const id = role + light;
    if (iconTex[id]) return iconTex[id];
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
    return (iconTex[id] = tex);
  }
  const capGeo = new RoundedBoxGeometry(0.92, 0.92, 0.42, 5, 0.13);
  const iconGeo = new PlaneGeometry(0.62, 0.62);
  const caps = [];
  for (let i = 0; i < 64; i++) {
    const kind = i % 5 === 0 || i % 7 === 3 ? RED : i % 4 === 1 ? INK : IVORY;
    const g = new Group();
    g.add(new Mesh(capGeo, lacquer(kind, 0.3)));
    // One keycap in three carries a piece, every piece in turn
    if (i % 3 === 0) {
      const icon = new Mesh(iconGeo, new MeshBasicMaterial({ map: iconTexture(ICONS[(i / 3) % 6], kind === IVORY), transparent: true, depthWrite: false }));
      icon.position.z = 0.212;
      g.add(icon);
    }
    g.scale.setScalar(0.74);
    scene.add(g);
    caps.push({ g, row: i < 32 ? 0 : 1, k: i % 32, flip: 0, flipTo: 0 });
  }

  // ------------------------------------------------------------------ chains that hang and sway
  const linkGeo = new TorusGeometry(0.28, 0.065, 18, 44);
  linkGeo.scale(1.5, 1, 1);
  const LINK = 0.62; // distance between two links
  const X = new Vector3(1, 0, 0);
  const q = new Quaternion();
  const twist = new Quaternion();
  const tangent = new Vector3();
  const pt = new Vector3();
  // Anchor points (relative to the ring), how much the chain swings, and the drop at the end of one
  const CHAINS = [
    { pts: [[-5.5, 9, -6], [-1.5, 0.2, -5.5], [5, -0.6, -5], [13, 0.5, -6]], sway: 0.35, speed: 0.55 },
    { pts: [[-6, -3.2, 3], [-1, -5.6, 4.5], [5, -5.2, 4], [11, -2.4, 2]], sway: 0.25, speed: 0.7 },
    { pts: [[-2.6, 13, -1], [-2.5, 9, -0.8], [-2.4, 5.6, -0.6]], sway: 0.45, speed: 0.9, drop: true },
  ];
  // The logo's drop, in red lacquer: round at the bottom, pointed at the top where it hangs
  const dropGeo = lathe([[0, 0], [0.3, 0.06], [0.42, 0.3], [0.4, 0.55], [0.28, 0.82], [0.12, 1.05], [0, 1.2]]);
  const chains = CHAINS.map((c) => {
    const base = c.pts.map(([x, y, z]) => new Vector3(x, y, z));
    const curve = new CatmullRomCurve3(base.map((v) => v.clone()), false, "centripetal");
    const n = Math.max(2, Math.round(curve.getLength() / LINK));
    const g = new Group();
    const links = [];
    for (let i = 0; i < n; i++) {
      const l = new Mesh(linkGeo, iron);
      g.add(l);
      links.push(l);
    }
    let pendant = null;
    if (c.drop) {
      pendant = new Mesh(dropGeo, red);
      pendant.scale.setScalar(0.9);
      g.add(pendant);
    }
    scene.add(g);
    return { ...c, g, base, curve, links, pendant, phase: Math.random() * 6 };
  });
  function layChain(c, t) {
    // The middle of a chain swings more than its ends; a chain that hangs free swings most at its end
    const last = c.base.length - 1;
    c.base.forEach((b, i) => {
      const w = c.drop ? i / last : Math.sin((i / last) * Math.PI);
      const s = reduce ? 0 : Math.sin(t * c.speed + c.phase) * c.sway * w;
      c.curve.points[i].set(b.x + s, b.y - Math.abs(s) * 0.25, b.z + s * 0.6);
    });
    c.curve.updateArcLengths();
    const n = c.links.length;
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      c.curve.getPointAt(u, pt);
      c.curve.getTangentAt(u, tangent);
      q.setFromUnitVectors(X, tangent);
      twist.setFromAxisAngle(X, i % 2 ? Math.PI / 2 : 0);
      c.links[i].position.copy(pt);
      c.links[i].quaternion.copy(q).multiply(twist);
    }
    if (c.pendant) {
      c.curve.getPointAt(1, pt);
      c.pendant.position.set(pt.x, pt.y - 1.2 * 0.9 - 0.15, pt.z);
      c.pendant.rotation.y = t * 0.4;
    }
  }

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
    camera.fov = wide ? 32 : 40;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  // ------------------------------------------------------------------ frame
  let spin = 0;
  let last = performance.now();
  const target = new Vector3();
  const TX = 0.38;
  const TZ = -0.14;
  const R = 4.3;
  function frame(now) {
    const dt = Math.min(50, now - last) / 1000;
    last = now;
    const rect = sceneEl.getBoundingClientRect();
    const p = clamp(-rect.top / (sceneEl.offsetHeight - innerHeight));
    pin.style.setProperty("--fade", (1 - step(0.03, 0.35, p)).toFixed(3));
    pin.style.setProperty("--m", step(0.05, 0.6, p).toFixed(3));
    // The last stretch fades to ink, the colour of the section that follows
    pin.style.setProperty("--end", step(0.82, 0.98, p).toFixed(3));
    if (rect.bottom <= 0 || rect.top >= innerHeight) return requestAnimationFrame(frame);
    sx += (mx - sx) * 0.05;
    sy += (my - sy) * 0.05;
    if (!reduce) spin += dt * 0.16;
    const t = now / 1000;

    // Right of the text on wide screens, under it on phones
    const side = wide ? 3.4 : 0;
    const lift = wide ? 0 : 5.2;
    const ringY = wide ? 0 : -3.2;
    // Scrolling: the bishop splits along its seam. The camera comes round to face it (never so
    // close that the stone gets soft), the halves open like doors on a red heart and draw apart,
    // the keycaps open out, the chains rise away; then everything fades to ink
    const c1 = step(0.04, 0.5, p); // camera to the front
    const sp = step(0.12, 0.62, p); // the halves open
    const far = step(0.5, 0.95, p); // ...then leave
    const by = -3.1 + ringY;
    const startPos = new Vector3(-side + sx * 0.8, ringY + 1.4 + lift - sy * 0.6, wide ? 23 : 31);
    const endPos = new Vector3(sx * 0.6 * (1 - far), by + 2.9 - sy * 0.4 * (1 - far), wide ? 17.5 : 24);
    camera.position.lerpVectors(startPos, endPos, c1);
    const startT = new Vector3(-side, ringY + lift, 0);
    const endT = new Vector3(0, by + 2.7, 0);
    target.lerpVectors(startT, endT, c1);
    camera.lookAt(target);
    const open = far * far;

    hero.position.set(0, by + (reduce ? 0 : Math.sin(t * 0.8) * 0.12 * (1 - sp)), 0);
    hero.rotation.y = (reduce ? 0 : Math.sin(t / 2.6) * 0.22 + sx * 0.3) * (1 - c1);
    for (const h of halves) {
      const sg = h.userData.sign;
      h.position.x = sg * (sp * 0.3 + far * far * 0.9);
      h.position.z = -sp * 0.05;
      h.rotation.y = sg * sp * 0.32;
    }
    heart.emissiveIntensity = sp * (0.12 + (reduce ? 0 : Math.sin(t * 2.2) * 0.04));
    core.intensity = sp * 45 * (1 - far * 0.5);

    for (const c of caps) {
      c.flip += (c.flipTo - c.flip) * 0.12;
      const a = c.k * ((Math.PI * 2) / 32) + spin + c.row * (Math.PI / 32);
      // A tilted orbit around the bishop's waist
      const RR = R * (1 + open * 3.2);
      const ox = Math.sin(a) * RR;
      const oy = (c.row - 0.5) * 0.82;
      const oz = Math.cos(a) * RR;
      const y1 = oy * Math.cos(TX) - oz * Math.sin(TX);
      const z1 = oy * Math.sin(TX) + oz * Math.cos(TX);
      c.g.position.set(ox * Math.cos(TZ) - y1 * Math.sin(TZ), ringY - 0.4 + ox * Math.sin(TZ) + y1 * Math.cos(TZ), z1);
      c.g.rotation.set(-TX, a + c.flip * Math.PI, TZ, "YXZ");
    }
    for (const c of chains) {
      // On phones the text takes the top: the chains keep to the object's sides and below
      const px = wide ? 0 : c.drop ? 6.9 : 0;
      const py = wide ? 0 : c.drop ? 0 : -3;
      c.g.position.set(px, ringY + py + open * 6, -open * 10);
      layChain(c, t);
    }
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
