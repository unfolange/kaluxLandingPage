import * as THREE from "three";

/*
 * The journey scene: Kaelux's infrastructure as one 3D object, top to bottom.
 *
 *   globe   your team and your customers, as lit points on a dotted globe
 *   models  any AI model: nodes on an orbit
 *   kaelux  the Kaelux layer: a hexagon
 *   systems your current systems: boxes on a plate
 *
 * Data rises from the systems, funnels through the Kaelux layer and the
 * models into the globe's south pole, and fans out along arcs to every
 * person on it.
 *
 * The page drives it with setFocus(f), f in [0, 5]:
 *   0 hero (the globe as a horizon under the headline)
 *   1 people  2 models  3 kaelux  4 systems   (the stack pulled apart)
 *   5 the whole thing, assembled
 */

export type JourneyOptions = {
  canvas: HTMLCanvasElement;
  reducedMotion: boolean;
};

export type Journey = {
  setFocus: (f: number) => void;
  setPointer: (x: number, y: number) => void;
  pulse: () => void;
  destroy: () => void;
};

const C = {
  holo: new THREE.Color("#9fd0ff"),
  accent: new THREE.Color("#268bff"),
  deep: new THREE.Color("#0d47ff"),
  dim: new THREE.Color("#5d6d8f"),
  team: new THREE.Color("#e6e8ed"),
  bg: new THREE.Color("#0b1120"),
};

const R = 1.5; // globe radius
const HEX_R = 2.05;
const LAYER_BASE = { systems: -1.5, kaelux: 0, models: 1.5 };
const GLOBE_GAP = 2.15; // models layer to globe centre

// Deterministic randomness, so the globe looks the same on every visit.
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function dotTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.3, "rgba(255,255,255,0.6)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function ring(r: number, n: number, rot = 0) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < n; i++) {
    const a = rot + (i / n) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
  }
  return pts;
}

function latLon(lat: number, lon: number, r = R) {
  const la = (lat * Math.PI) / 180;
  const lo = (lon * Math.PI) / 180;
  return new THREE.Vector3(r * Math.cos(la) * Math.cos(lo), r * Math.sin(la), -r * Math.cos(la) * Math.sin(lo));
}

type Mat = THREE.Material & { opacity: number };
type Layer = { group: THREE.Group; mats: { m: Mat; base: number }[]; level: number };

export function createJourney({ canvas, reducedMotion }: JourneyOptions): Journey {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  const root = new THREE.Group();
  scene.add(root);

  const tex = dotTexture();
  const glow = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending } as const;

  const layers: Layer[] = [];
  const makeLayer = () => {
    const l: Layer = { group: new THREE.Group(), mats: [], level: 1 };
    root.add(l.group);
    layers.push(l);
    return l;
  };
  const track = <T extends Mat>(l: Layer, m: T) => {
    l.mats.push({ m, base: m.opacity });
    return m;
  };
  const lineMat = (l: Layer, color: THREE.Color, opacity: number) =>
    track(l, new THREE.LineBasicMaterial({ color, opacity, ...glow }));

  // ---------------------------------------------------------------- systems
  const systems = makeLayer();
  {
    const s = 2.2;
    const n = 8;
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= n; i++) {
      const t = -s + (2 * s * i) / n;
      pts.push(new THREE.Vector3(t, 0, -s), new THREE.Vector3(t, 0, s));
      pts.push(new THREE.Vector3(-s, 0, t), new THREE.Vector3(s, 0, t));
    }
    systems.group.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), lineMat(systems, C.dim, 0.35)));
    const boxMat = lineMat(systems, C.holo, 0.6);
    const boxes: [number, number, number, number, number][] = [
      [-1.4, -0.9, 0.7, 0.55, 0.5],
      [-0.3, -1.3, 0.5, 0.35, 0.5],
      [0.9, -0.8, 0.6, 0.8, 0.6],
      [1.5, 0.6, 0.45, 0.3, 0.7],
      [-1.2, 0.9, 0.55, 0.42, 0.55],
      [0.15, 0.95, 0.8, 0.22, 0.45],
      [-0.2, -0.1, 0.35, 0.6, 0.35],
    ];
    for (const [x, z, w, h, d] of boxes) {
      const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)), boxMat);
      e.position.set(x, h / 2, z);
      systems.group.add(e);
    }
  }

  // ----------------------------------------------------------------- kaelux
  const kaelux = makeLayer();
  let innerRing: THREE.LineLoop;
  let kaeFill: THREE.MeshBasicMaterial;
  {
    const hex = ring(HEX_R, 6, Math.PI / 6);
    kaelux.group.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(hex), lineMat(kaelux, C.accent, 0.95)));
    kaelux.group.add(
      new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(ring(HEX_R * 1.07, 6, Math.PI / 6)), lineMat(kaelux, C.holo, 0.25)),
    );
    const shape = new THREE.Shape(hex.map((p) => new THREE.Vector2(p.x, -p.z)));
    kaeFill = track(kaelux, new THREE.MeshBasicMaterial({ color: C.deep, opacity: 0.18, side: THREE.DoubleSide, ...glow }));
    const fill = new THREE.Mesh(new THREE.ShapeGeometry(shape), kaeFill);
    fill.rotation.x = -Math.PI / 2;
    kaelux.group.add(fill);
    const dash = track(kaelux, new THREE.LineDashedMaterial({ color: C.holo, opacity: 0.7, dashSize: 0.14, gapSize: 0.1, ...glow }));
    innerRing = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(ring(1.35, 96)), dash);
    innerRing.computeLineDistances();
    kaelux.group.add(innerRing);
    const nodes = track(kaelux, new THREE.PointsMaterial({ color: C.holo, size: 0.22, map: tex, opacity: 1, ...glow }));
    kaelux.group.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(hex), nodes));
  }

  // ----------------------------------------------------------------- models
  const models = makeLayer();
  const modelNodes = new THREE.Group();
  {
    const orbit = lineMat(models, C.holo, 0.22);
    models.group.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(ring(1.75, 96)), orbit));
    models.group.add(modelNodes);
    const node = lineMat(models, C.holo, 0.9);
    const spoke = lineMat(models, C.accent, 0.25);
    const octa = new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.17));
    ring(1.75, 7).forEach((p, i) => {
      const n = new THREE.LineSegments(octa, i === 6 ? orbit : node); // the hollow one: the model that comes next
      n.position.copy(p);
      modelNodes.add(n);
      modelNodes.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), p]), spoke));
    });
  }

  // ------------------------------------------------------------------ globe
  const globe = makeLayer();
  const globeSpin = new THREE.Group();
  globe.group.add(globeSpin);
  const rand = rng(7);

  // Occluder: hides the far side of the globe so it reads as a solid.
  const occluder = new THREE.Mesh(new THREE.SphereGeometry(R * 0.99, 48, 32), new THREE.MeshBasicMaterial({ color: C.bg }));
  occluder.renderOrder = -1;
  globe.group.add(occluder);

  // Atmosphere: the glowing horizon.
  const atmoMat = new THREE.ShaderMaterial({
    uniforms: { uColor: { value: C.accent.clone() }, uOpacity: { value: 1 } },
    vertexShader: `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec3 vNormal;
      void main() {
        float i = pow(0.58 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
        gl_FragColor = vec4(uColor, 1.0) * i * uOpacity * 0.55;
      }`,
    side: THREE.BackSide,
    ...glow,
  });
  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(R * 1.14, 64, 48), atmoMat);
  globe.group.add(atmosphere);

  // Dotted surface (Fibonacci sphere).
  {
    const N = 2400;
    const pos = new Float32Array(N * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      pos.set([Math.cos(th) * r * R, y * R, Math.sin(th) * r * R], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const m = track(globe, new THREE.PointsMaterial({ color: C.holo, size: 0.028, map: tex, opacity: 0.45, ...glow }));
    globeSpin.add(new THREE.Points(g, m));
    const eq = lineMat(globe, C.holo, 0.12);
    for (const lat of [-40, 0, 40]) {
      const rr = R * Math.cos((lat * Math.PI) / 180);
      const l = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(ring(rr * 1.002, 128)), eq);
      l.position.y = R * Math.sin((lat * Math.PI) / 180);
      globeSpin.add(l);
    }
  }

  // People: your team (light) and your customers (blue), mostly in
  // Latin America, some anywhere.
  type Person = { p: THREE.Vector3; team: boolean; arc: THREE.Vector3[]; phase: number; flash: number };
  const people: Person[] = [];
  {
    const add = (lat: number, lon: number, team: boolean) => people.push({ p: latLon(lat, lon), team, arc: [], phase: rand(), flash: 0 });
    for (let i = 0; i < 22; i++) add(-38 + rand() * 58, -82 + rand() * 46, rand() < 0.4);
    for (let i = 0; i < 16; i++) add(-30 + rand() * 95, -180 + rand() * 360, rand() < 0.3);
    // A few near the top, so the hero horizon has people on it.
    for (let i = 0; i < 8; i++) add(45 + rand() * 25, -180 + rand() * 360, rand() < 0.5);
  }
  const hub = new THREE.Vector3(0, -1, 0); // south pole, where data enters
  const ARC_N = 56;
  const arcMat = lineMat(globe, C.accent, 0.35);
  const arcLines: THREE.Line[] = [];
  for (const person of people) {
    const b = person.p.clone().normalize();
    const omega = hub.angleTo(b);
    const so = Math.sin(omega);
    for (let k = 0; k <= ARC_N; k++) {
      const t = k / ARC_N;
      const v = hub
        .clone()
        .multiplyScalar(Math.sin((1 - t) * omega) / so)
        .add(b.clone().multiplyScalar(Math.sin(t * omega) / so));
      person.arc.push(v.multiplyScalar(R * (1 + 0.16 * Math.sin(Math.PI * t))));
    }
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(person.arc), arcMat);
    line.geometry.setDrawRange(0, reducedMotion ? ARC_N + 1 : 0);
    arcLines.push(line);
    globeSpin.add(line);
  }
  const P = people.length;
  const peoplePos = new Float32Array(P * 3);
  const peopleCol = new Float32Array(P * 3);
  const haloCol = new Float32Array(P * 3);
  people.forEach((person, i) => peoplePos.set([person.p.x * 1.01, person.p.y * 1.01, person.p.z * 1.01], i * 3));
  const peopleGeo = new THREE.BufferGeometry();
  peopleGeo.setAttribute("position", new THREE.BufferAttribute(peoplePos, 3));
  peopleGeo.setAttribute("color", new THREE.BufferAttribute(peopleCol, 3));
  const haloGeo = new THREE.BufferGeometry();
  haloGeo.setAttribute("position", new THREE.BufferAttribute(peoplePos, 3));
  haloGeo.setAttribute("color", new THREE.BufferAttribute(haloCol, 3));
  const peopleMat = track(globe, new THREE.PointsMaterial({ size: 0.13, map: tex, vertexColors: true, opacity: 1, ...glow }));
  const haloMat = track(globe, new THREE.PointsMaterial({ size: 0.42, map: tex, vertexColors: true, opacity: 0.55, ...glow }));
  globeSpin.add(new THREE.Points(peopleGeo, peopleMat));
  globeSpin.add(new THREE.Points(haloGeo, haloMat));

  // Packets travelling along the arcs, pole to person.
  const packetPos = new Float32Array(P * 3);
  const packetGeo = new THREE.BufferGeometry();
  packetGeo.setAttribute("position", new THREE.BufferAttribute(packetPos, 3));
  const packetMat = track(globe, new THREE.PointsMaterial({ color: C.holo, size: 0.08, map: tex, opacity: 0.95, ...glow }));
  const packets = new THREE.Points(packetGeo, packetMat);
  if (!reducedMotion) globeSpin.add(packets);

  // ------------------------------------------------------- spine + particles
  const spineMat = new THREE.LineBasicMaterial({ color: C.accent, opacity: 0.22, ...glow });
  const spinePos = new Float32Array(6);
  const spineGeo = new THREE.BufferGeometry();
  spineGeo.setAttribute("position", new THREE.BufferAttribute(spinePos, 3));
  root.add(new THREE.LineSegments(spineGeo, spineMat));

  const beamPos = new Float32Array(6 * 6);
  const beamGeo = new THREE.BufferGeometry();
  beamGeo.setAttribute("position", new THREE.BufferAttribute(beamPos, 3));
  root.add(new THREE.LineSegments(beamGeo, new THREE.LineBasicMaterial({ color: C.accent, opacity: 0.16, ...glow })));
  const hexXZ = ring(HEX_R, 6, Math.PI / 6);

  const Q = reducedMotion ? 0 : 170;
  const qPos = new Float32Array(Q * 3);
  const qCol = new Float32Array(Q * 3);
  const qDir = new Float32Array(Q * 2);
  const qR = new Float32Array(Q);
  const qT = new Float32Array(Q);
  const qSpeed = new Float32Array(Q);
  for (let i = 0; i < Q; i++) {
    const a = rand() * Math.PI * 2;
    qDir[i * 2] = Math.cos(a);
    qDir[i * 2 + 1] = Math.sin(a);
    qR[i] = Math.sqrt(rand()) * 1.7;
    qT[i] = rand();
    qSpeed[i] = 0.05 + rand() * 0.07;
  }
  const qGeo = new THREE.BufferGeometry();
  qGeo.setAttribute("position", new THREE.BufferAttribute(qPos, 3));
  qGeo.setAttribute("color", new THREE.BufferAttribute(qCol, 3));
  if (Q) root.add(new THREE.Points(qGeo, new THREE.PointsMaterial({ size: 0.07, map: tex, vertexColors: true, opacity: 0.9, ...glow })));

  // The pulse: a ring that climbs the stack, then lights every arc.
  const pulseMat = new THREE.MeshBasicMaterial({ color: C.holo, opacity: 0, side: THREE.DoubleSide, ...glow });
  const pulseRing = new THREE.Mesh(new THREE.RingGeometry(0.96, 1, 96), pulseMat);
  pulseRing.rotation.x = -Math.PI / 2;
  root.add(pulseRing);
  let pulseT = -1;
  let arcFlash = 0;

  // ------------------------------------------------------------- the camera
  // Per stage: what to look at (a function of the current layer heights),
  // the camera offset from it, how far the stack is pulled apart, how far
  // the image is shifted right (to clear the text column), and how bright
  // each layer is: [systems, kaelux, models, globe].
  type Y = { sys: number; kae: number; mod: number; glo: number };
  type Stage = {
    look: (y: Y) => number;
    off: [number, number, number];
    spread: number;
    shift: number;
    lit: [number, number, number, number];
  };
  const STAGES: Stage[] = [
    { look: (y) => y.glo + R + 0.92, off: [0, 0.32, 3.5], spread: 1.35, shift: 0, lit: [0.5, 0.5, 0.5, 1] },
    { look: (y) => y.glo, off: [1.6, 1.3, 5.9], spread: 1.35, shift: 0.17, lit: [0.25, 0.25, 0.3, 1.3] },
    { look: (y) => y.mod + 0.4, off: [2.2, 1.7, 6.6], spread: 1.35, shift: 0.17, lit: [0.25, 0.3, 1.6, 0.45] },
    { look: (y) => y.kae, off: [2.2, 2.1, 6.6], spread: 1.35, shift: 0.17, lit: [0.3, 1.6, 0.3, 0.35] },
    { look: (y) => y.sys + 0.3, off: [2.2, 2.5, 6.6], spread: 1.35, shift: 0.17, lit: [1.6, 0.3, 0.25, 0.3] },
    { look: (y) => (y.sys + y.glo + R) / 2, off: [4.6, 2.8, 12.4], spread: 1, shift: 0.15, lit: [1, 1, 1, 1] },
  ];

  // ------------------------------------------------------------------ state
  let focus = 0;
  let shown = 0; // eased focus
  const pointer = new THREE.Vector2();
  const tilt = new THREE.Vector2();
  let width = 1;
  let height = 1;
  let running = false;
  let raf = 0;
  let last = performance.now();
  let elapsed = 0;
  const camPos = new THREE.Vector3();
  const camLook = new THREE.Vector3();
  const tmp = new THREE.Vector3();

  const resize = () => {
    const parent = canvas.parentElement!;
    width = parent.clientWidth;
    height = parent.clientHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };

  // Always returns two real stages, whatever f is (NaN, negative, > 5).
  const stageAt = (f: number) => {
    const safe = Number.isFinite(f) ? Math.min(5, Math.max(0, f)) : 0;
    const i = Math.min(4, Math.floor(safe));
    const t = smooth(Math.min(1, Math.max(0, safe - i)));
    return { a: STAGES[i], b: STAGES[i + 1], t };
  };

  const frame = (now: number) => {
    // A rAF timestamp can be earlier than the performance.now() saved in
    // start(), so dt is clamped at 0 as well as capped.
    const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
    last = now;
    elapsed += dt;
    const ambient = reducedMotion ? 0 : 1;

    shown = reducedMotion ? Math.round(focus) : shown + (focus - shown) * Math.min(1, dt * 5);
    if (!Number.isFinite(shown)) shown = focus;
    shown = Math.min(5, Math.max(0, shown));
    const { a, b, t } = stageAt(shown);
    const spread = lerp(a.spread, b.spread, t);

    // Layer heights.
    const y: Y = {
      sys: LAYER_BASE.systems * spread,
      kae: LAYER_BASE.kaelux,
      mod: LAYER_BASE.models * spread,
      glo: LAYER_BASE.models * spread + GLOBE_GAP * spread,
    };
    systems.group.position.y = y.sys;
    kaelux.group.position.y = y.kae;
    models.group.position.y = y.mod;
    globe.group.position.y = y.glo;

    // Brightness per layer.
    layers.forEach((l, i) => {
      const target = lerp(a.lit[i], b.lit[i], t);
      l.level += (target - l.level) * Math.min(1, reducedMotion ? 1 : dt * 6);
      for (const { m, base } of l.mats) m.opacity = Math.min(1, base * l.level);
    });
    atmoMat.uniforms.uOpacity.value = Math.min(1.4, globe.level);

    // Camera. Narrow screens step back so the subject still fits.
    const narrow = camera.aspect < 1 ? Math.min(2.1, 0.95 / camera.aspect) : 1;
    const look = lerp(a.look(y), b.look(y), t);
    camLook.set(0, look, 0);
    const isHero = shown < 1;
    const k = isHero ? lerp(1, narrow, Math.max(0, shown)) : narrow;
    camPos.set(lerp(a.off[0], b.off[0], t), lerp(a.off[1], b.off[1], t), lerp(a.off[2], b.off[2], t)).multiplyScalar(k);
    camera.position.copy(camLook).add(camPos);
    camera.lookAt(camLook);
    // Wide screens: shift the image right, clear of the text column.
    // Narrow screens: lift it up, clear of the text at the bottom.
    const shift = camera.aspect < 1 ? 0 : lerp(a.shift, b.shift, t);
    const lift = camera.aspect < 1 ? 0.2 * Math.min(1, shown) : 0;
    camera.setViewOffset(width, height, -shift * width, lift * height, width, height);

    // Pointer tilt, gentle.
    tilt.x += (pointer.y * 0.08 - tilt.x) * Math.min(1, dt * 3);
    tilt.y += (pointer.x * 0.16 - tilt.y) * Math.min(1, dt * 3);
    root.rotation.set(tilt.x, tilt.y, 0);

    globeSpin.rotation.y = -0.35 + Math.sin(elapsed * 0.05) * 0.4 * ambient;
    innerRing.rotation.y = -elapsed * 0.25 * ambient;
    modelNodes.rotation.y = elapsed * 0.08 * ambient;

    // Spine: systems up to the globe's south pole.
    const pole = y.glo - R;
    spinePos.set([0, y.sys, 0, 0, pole, 0]);
    spineGeo.attributes.position.needsUpdate = true;
    for (let i = 0; i < 6; i++) {
      const p = hexXZ[i];
      beamPos.set([p.x * 0.8, y.sys, p.z * 0.8, p.x, y.kae, p.z], i * 6);
    }
    beamGeo.attributes.position.needsUpdate = true;

    // Load moment: arcs draw out from the pole, one after another.
    if (!reducedMotion && elapsed < 4) {
      arcLines.forEach((l, i) => {
        const p = Math.min(1, Math.max(0, (elapsed - 0.3 - i * 0.04) / 1.2));
        l.geometry.setDrawRange(0, Math.floor(smooth(p) * (ARC_N + 1)));
      });
    }

    // Pulse.
    let boost = 1;
    if (pulseT >= 0) {
      pulseT += dt / 1.6;
      const py = lerp(y.sys, pole, pulseT);
      pulseRing.position.y = py;
      const taper = py > y.mod ? 1 - (py - y.mod) / (pole - y.mod) : 1;
      pulseRing.scale.setScalar((1.3 + Math.sin(pulseT * Math.PI) * 0.9) * Math.max(0.05, taper));
      pulseMat.opacity = Math.sin(pulseT * Math.PI) * 0.8;
      kaeFill.opacity = Math.min(0.6, kaeFill.opacity + Math.max(0, 1 - Math.abs(py - y.kae) / 0.6) * 0.35);
      boost = 1 + Math.sin(pulseT * Math.PI) * 2.5;
      if (pulseT >= 1) {
        pulseT = -1;
        pulseMat.opacity = 0;
        arcFlash = 1;
      }
    }
    arcFlash = Math.max(0, arcFlash - dt * 0.8);
    arcMat.opacity = Math.min(1, arcMat.opacity + arcFlash * 0.6);

    // Particles: rise through the stack, then funnel into the pole.
    if (Q) {
      for (let i = 0; i < Q; i++) {
        qT[i] += qSpeed[i] * dt * boost;
        if (qT[i] > 1) qT[i] -= 1;
        const py = lerp(y.sys, pole, qT[i]);
        const taper = py > y.mod ? Math.max(0, 1 - (py - y.mod) / (pole - y.mod)) : 1;
        const r = qR[i] * taper * taper;
        qPos.set([qDir[i * 2] * r, py, qDir[i * 2 + 1] * r], i * 3);
        const near = Math.max(0, 1 - Math.abs(py - y.kae) / 0.5);
        const c = C.accent.clone().lerp(C.holo, near);
        const fade = Math.min(1, qT[i] / 0.06, (1 - qT[i]) / 0.06);
        qCol.set([c.r * fade, c.g * fade, c.b * fade], i * 3);
      }
      qGeo.attributes.position.needsUpdate = true;
      qGeo.attributes.color.needsUpdate = true;
    }

    // Packets along arcs; a person's halo flashes when one arrives.
    people.forEach((person, i) => {
      const col = person.team ? C.team : C.accent;
      if (!reducedMotion) {
        person.phase += dt * 0.22 * (1 + arcFlash * 2);
        if (person.phase >= 1) {
          person.phase -= 1;
          person.flash = 1;
        }
        const f = person.phase * ARC_N;
        const k0 = Math.floor(f);
        const p0 = person.arc[k0];
        const p1 = person.arc[Math.min(ARC_N, k0 + 1)];
        tmp.copy(p0).lerp(p1, f - k0);
        packetPos.set([tmp.x, tmp.y, tmp.z], i * 3);
      }
      person.flash = Math.max(0, person.flash - dt * 1.4);
      peopleCol.set([col.r, col.g, col.b], i * 3);
      const h = 0.25 + person.flash * 0.9 + arcFlash * 0.5;
      haloCol.set([col.r * h, col.g * h, col.b * h], i * 3);
    });
    packetGeo.attributes.position.needsUpdate = true;
    peopleGeo.attributes.color.needsUpdate = true;
    haloGeo.attributes.color.needsUpdate = true;

    renderer.render(scene, camera);
    if (running && !reducedMotion) raf = requestAnimationFrame(frame);
  };

  const renderOnce = () => {
    last = performance.now();
    frame(last);
  };
  const start = () => {
    if (running) return;
    running = true;
    last = performance.now();
    if (reducedMotion) renderOnce();
    else raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  const ro = new ResizeObserver(() => {
    resize();
    renderOnce();
  });
  ro.observe(canvas.parentElement!);

  let inView = true;
  const io = new IntersectionObserver(([e]) => {
    inView = e.isIntersecting;
    if (inView && !document.hidden) start();
    else stop();
  });
  io.observe(canvas);
  const onVis = () => (document.hidden || !inView ? stop() : start());
  document.addEventListener("visibilitychange", onVis);

  resize();
  start();

  return {
    setFocus(f) {
      if (!Number.isFinite(f)) return;
      focus = Math.max(0, Math.min(5, f));
      if (reducedMotion) renderOnce();
    },
    setPointer(x, y) {
      pointer.set(x, y);
    },
    pulse() {
      if (!reducedMotion && pulseT < 0) pulseT = 0;
    },
    destroy() {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      scene.traverse((o) => {
        const obj = o as THREE.Mesh;
        obj.geometry?.dispose();
        const m = obj.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(m)) m.forEach((x) => x.dispose());
        else m?.dispose();
      });
      tex.dispose();
      renderer.dispose();
    },
  };
}
