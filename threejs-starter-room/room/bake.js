// One-bounce daylight bake. Run once with `npm run bake`; it writes bounce.bin, which main.js loads.
// Daylight enters only through the window, so every vertex gathers two things, both aimed straight at their source
// (aiming random rays at small bright sources is what made the earlier bake blotchy):
//   sky:  light from the sky seen through the window opening, sampled on a grid across the opening;
//   sun:  sunlight reflected once off whatever the sun patch lands on. Sun rays are traced in through the
//         window; each hit becomes a small reflecting light that every vertex can see.
// The direct sun itself stays live in the page.
import * as THREE from 'three';
import { readFileSync, writeFileSync } from 'node:fs';
import jpeg from 'jpeg-js';
import { scene, sun, sky, WIN, AIR, bakedMeshes, W } from './room.js';
import { rayBox } from './collision.js';

const EPS = 1e-3;
const SKY_GRID = [12, 16];  // samples across the opening (y, z) for sky light
const SUN_GRID = [18, 24];  // sun rays traced in through the opening (y, z)
const R2_MIN = 0.04;        // no closer than 20 cm to a sunlit point, so one point can't flare up a neighbour
scene.updateMatrixWorld(true);

// A textured surface reflects its colour map's average (taken in linear light, as the renderer mixes it).
const averages = new Map();
function albedo(mat) {
  const name = mat.userData.tex;
  if (!name || mat.userData.detail) return mat.color;
  if (!averages.has(name)) {
    const { data } = jpeg.decode(readFileSync(new URL(`./textures/${name}_diff_1k.jpg`, import.meta.url)));
    const c = new THREE.Color(), sum = new THREE.Color(0, 0, 0), px = data.length / 4;
    for (let i = 0; i < data.length; i += 4) sum.add(c.setRGB(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255, THREE.SRGBColorSpace));
    averages.set(name, sum.multiplyScalar(1 / px).multiply(mat.color));
    console.log(`${name}: average colour #${averages.get(name).getHexString()}`);
  }
  return averages.get(name);
}

// shortcut: everything is traced as its world bounding box. Exact for boxes turned in 90° steps,
// blocky for the lamp, pot and plant; switch to a BVH (three-mesh-bvh) if round shapes need true shading.
const solids = [];
scene.traverse((o) => {
  if (!o.isMesh || o === sky) return;
  const b = new THREE.Box3().setFromObject(o);
  solids.push({ min: b.min.toArray(), max: b.max.toArray(), color: albedo(o.material) });
});

function nearest(o, d) {
  let best = null;
  for (const s of solids) {
    const h = rayBox(o, d, s.min, s.max);
    if (h && h.t > EPS && (!best || h.t < best.t)) best = { t: h.t, axis: h.axis, sign: h.sign, s };
  }
  return best;
}
const blocked = (o, d, dist) => solids.some((s) => {
  const h = rayBox(o, d, s.min, s.max);
  return h && h.t > EPS && h.t < dist - EPS;
});

// sample points on the outside face of the window wall, inside the opening (normal into the room is -x)
const outerX = W / 2 + 0.2 + EPS;
function grid([ny, nz]) {
  const pts = [];
  for (let i = 0; i < ny; i++) for (let j = 0; j < nz; j++) {
    pts.push([outerX, WIN.y0 + ((i + 0.5) / ny) * (WIN.y1 - WIN.y0), WIN.z0 + ((j + 0.5) / nz) * (WIN.z1 - WIN.z0)]);
  }
  return pts;
}
const area = (WIN.y1 - WIN.y0) * (WIN.z1 - WIN.z0);
const skyPts = grid(SKY_GRID), skyL = sky.material.color, skyDA = area / skyPts.length;

// trace sun rays in through the opening; each one that lands becomes a reflecting point light
const toSun = sun.position.clone().sub(sun.target.position).normalize().toArray();
const inward = toSun.map((v) => -v);
const sunPts = grid(SUN_GRID);
const sunFlux = sun.color.clone().multiplyScalar((sun.intensity * area * toSun[0]) / sunPts.length); // flux per ray
const vpls = [];
for (const s of sunPts) {
  const h = nearest(s, inward);
  if (!h) continue;
  const n = [0, 0, 0];
  n[h.axis] = h.sign;
  if (n[0] * toSun[0] + n[1] * toSun[1] + n[2] * toSun[2] <= 0) continue;
  // radiant intensity along the surface normal of a diffuse reflector: flux * albedo / pi
  vpls.push({ p: s.map((v, k) => v + inward[k] * h.t + n[k] * EPS), n, I: h.s.color.clone().multiply(sunFlux).multiplyScalar(1 / Math.PI) });
}
console.log(`${vpls.length} of ${sunPts.length} sun rays landed in the room`);

// Vertices tucked into a wall, floor or ceiling seam are hidden; light them as the nearest point in open space
// (room, openings or hallway), not from behind the wall (that leak drew bright lines along the corners).
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
function intoRoom(p) {
  let best = null, bestD = Infinity;
  for (const [mn, mx] of AIR) {
    const q = p.map((v, k) => clamp(v, mn[k] + EPS, mx[k] - EPS));
    const dd = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 + (q[2] - p[2]) ** 2;
    if (dd < bestD) { bestD = dd; best = q; }
  }
  return best;
}

const d = [0, 0, 0];
function irradiance(o, n, acc) {
  for (const s of skyPts) {
    d[0] = s[0] - o[0]; d[1] = s[1] - o[1]; d[2] = s[2] - o[2];
    const dist = Math.hypot(d[0], d[1], d[2]);
    d[0] /= dist; d[1] /= dist; d[2] /= dist;
    const cosV = n.x * d[0] + n.y * d[1] + n.z * d[2], cosW = d[0];
    if (cosV <= 0 || cosW <= 0 || blocked(o, d, dist)) continue;
    const k = (cosV * cosW * skyDA) / (dist * dist);
    acc.r += skyL.r * k; acc.g += skyL.g * k; acc.b += skyL.b * k;
  }
  for (const v of vpls) {
    d[0] = v.p[0] - o[0]; d[1] = v.p[1] - o[1]; d[2] = v.p[2] - o[2];
    const dist = Math.hypot(d[0], d[1], d[2]);
    d[0] /= dist; d[1] /= dist; d[2] /= dist;
    const cosV = n.x * d[0] + n.y * d[1] + n.z * d[2];
    const cosQ = -(v.n[0] * d[0] + v.n[1] * d[1] + v.n[2] * d[2]);
    if (cosV <= 0 || cosQ <= 0 || blocked(o, d, dist)) continue;
    const k = (cosV * cosQ) / Math.max(dist * dist, R2_MIN);
    acc.r += v.I.r * k; acc.g += v.I.g * k; acc.b += v.I.b * k;
  }
}

const meshes = bakedMeshes();
const total = meshes.reduce((sum, m) => sum + m.geometry.attributes.position.count, 0);
const out = new Float32Array(total * 3);
const p = new THREE.Vector3(), n = new THREE.Vector3(), nm = new THREE.Matrix3(), acc = new THREE.Color();
const started = Date.now();
let i = 0;
for (const m of meshes) {
  const pos = m.geometry.attributes.position, nrm = m.geometry.attributes.normal;
  nm.getNormalMatrix(m.matrixWorld);
  for (let v = 0; v < pos.count; v++, i++) {
    p.fromBufferAttribute(pos, v).applyMatrix4(m.matrixWorld);
    n.fromBufferAttribute(nrm, v).applyMatrix3(nm).normalize();
    acc.setRGB(0, 0, 0);
    irradiance(intoRoom([p.x + n.x * EPS, p.y + n.y * EPS, p.z + n.z * EPS]), n, acc);
    out[i * 3] = acc.r;
    out[i * 3 + 1] = acc.g;
    out[i * 3 + 2] = acc.b;
  }
}

writeFileSync(new URL('./bounce.bin', import.meta.url), new Uint8Array(out.buffer));
const lum = out.filter((_, k) => k % 3 === 1);
console.log(`baked ${total} vertices in ${((Date.now() - started) / 1000).toFixed(1)}s; green irradiance max ${Math.max(...lum).toFixed(3)}, mean ${(lum.reduce((a, c) => a + c, 0) / lum.length).toFixed(3)}`);
