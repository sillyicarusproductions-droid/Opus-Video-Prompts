// The room itself, with no renderer or DOM, so both the page (main.js) and the bake (bake.js) build the same scene.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const W = 8, D = 6, H = 2.8;   // room: x in [-4, 4], z in [-3, 3]
export const WIN = { z0: -1.3, z1: 0.3, y0: 0.9, y1: 2.1 }; // window opening in the right (+x) wall
export const DOOR = { x0: -2.95, x1: -2.05, h: 2.1 };         // doorway in the front (+z, TV) wall
const HALL = { x0: -3.1, x1: -1.9, z0: D / 2 + 0.2, z1: D / 2 + 3.2 }; // hallway behind the doorway (inside faces)
// Open space you can stand in: the room, the two openings and the hallway, as [min, max] boxes.
export const AIR = [
  [[-W / 2, 0, -D / 2], [W / 2, H, D / 2]],
  [[W / 2, WIN.y0, WIN.z0], [W / 2 + 0.2, WIN.y1, WIN.z1]],
  [[DOOR.x0, 0, D / 2], [DOOR.x1, DOOR.h, D / 2 + 0.2]],
  [[HALL.x0, 0, HALL.z0], [HALL.x1, H, HALL.z1]],
];
const CELL = 0.25;                     // baked light is stored per vertex, so big faces are split into ~25 cm cells
const seg = (v) => Math.max(1, Math.ceil(v / CELL));

export const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a1a);
export const colliders = [];

function solid(obj) {
  obj.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(obj);
  colliders.push({ minX: b.min.x, maxX: b.max.x, minZ: b.min.z, maxZ: b.max.z });
}

function mesh(geo, color, x, y, z, parent, extra = {}) {
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, ...extra }));
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
}
// UVs in metres from the box's position in its parent (each face uses its own two axes), so a texture
// tiles at its real-world size and lines up across neighbouring boxes, like the wall pieces around the window.
// Non-indexed geometry (RoundedBoxGeometry is built that way) picks one projection per triangle, from its average normal:
// per-vertex picks would switch axis mid-triangle on the rounded edges and smear the texture.
function metreUVs(geo, ox, oy, oz) {
  const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv;
  const perTri = !geo.index;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + ox, y = p.getY(i) + oy, z = p.getZ(i) + oz;
    const s = perTri ? i - (i % 3) : i, k = perTri ? 3 : 1;
    let ax = 0, ay = 0, az = 0;
    for (let j = s; j < s + k; j++) { ax += n.getX(j); ay += n.getY(j); az += n.getZ(j); }
    ax = Math.abs(ax); ay = Math.abs(ay); az = Math.abs(az);
    if (ax >= ay && ax >= az) uv.setXY(i, z, y);
    else if (ay >= az) uv.setXY(i, x, z);
    else uv.setXY(i, x, y);
  }
  return geo;
}
const box = (w, h, d, color, x, y, z, parent, extra) =>
  mesh(metreUVs(new THREE.BoxGeometry(w, h, d, seg(w), seg(h), seg(d)), x, y, z), color, x, y, z, parent, extra);
// Furniture: same as box() but with rounded edges of radius r, so edges catch light like real ones.
const rbox = (w, h, d, r, color, x, y, z, parent, extra) =>
  mesh(metreUVs(new RoundedBoxGeometry(w, h, d, 2, r), x, y, z), color, x, y, z, parent, extra);

// A Poly Haven CC0 texture set in textures/ (<name>_diff/_nor_gl/_rough_1k.jpg); tile = metres one repeat covers.
// detail: use only its surface relief (normal + roughness) and keep the material's own colour.
// main.js loads the maps; bake.js reads the colour map's average for the bounce.
const tex = (name, tile, detail = false) => ({ userData: { tex: name, tile, detail } });

// --- room shell ---
// The walls and ceiling cast the sun's shadow from their sun-facing outer faces (shadowSide: FrontSide), 20 cm away
// from the inside. With three.js's default (inner faces), a point within ~1 cm of a join was as far from the sun as
// the face shading it, so the shadow test, with its bias, called it lit: a hairline of full sun along every join.
// Walls also run into the floor and ceiling slabs and into the walls they meet, so no join is left open.
const T = 0.2, LO = -0.02, HI = H + 0.02, X = W / 2, Z = D / 2;
const shell = { shadowSide: THREE.FrontSide };
// floor and ceiling: one slab each, under/over the room and the hallway; the ceiling is a full wall thickness
const slabD = HALL.z1 + T + Z + T, slabZ = (HALL.z1 - Z) / 2;
box(W + 2 * T, 0.02, slabD, 0xffffff, 0, -0.01, slabZ, scene, tex('wood_floor', 1.7)).castShadow = false;
box(W + 2 * T, T, slabD, 0xf4f1ea, 0, H + T / 2, slabZ, scene, shell);
for (const [x0, x1, y0, y1, z0, z1] of [
  [-X - T, X + T, LO, HI, -Z - T, -Z],                   // back wall
  [-X - T, -X, LO, HI, -Z - T, Z + T],                   // left wall
  [-X - T, DOOR.x0, LO, HI, Z, Z + T],                   // front wall, left of the doorway
  [DOOR.x1, X + T, LO, HI, Z, Z + T],                    // front wall, right of the doorway
  [DOOR.x0, DOOR.x1, DOOR.h, HI, Z, Z + T],              // over the doorway
  [X, X + T, LO, HI, -Z - T, WIN.z0],                    // right wall, either side of the window
  [X, X + T, LO, HI, WIN.z1, Z + T],
  [X, X + T, LO, WIN.y0, WIN.z0, WIN.z1],                // below the window
  [X, X + T, WIN.y1, HI, WIN.z0, WIN.z1],                // above the window
  [HALL.x0 - T, HALL.x0, LO, HI, Z, HALL.z1 + T],        // hallway sides, starting inside the front wall
  [HALL.x1, HALL.x1 + T, LO, HI, Z, HALL.z1 + T],
  [HALL.x0 - T, HALL.x1 + T, LO, HI, HALL.z1, HALL.z1 + T], // hallway end
]) {
  const wall = box(x1 - x0, y1 - y0, z1 - z0, 0xffffff, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, scene, { ...tex('beige_wall_001', 3), ...shell });
  if (y0 < 0) solid(wall); // pieces hanging over the door and window don't block walking
}
const wallX = X + T / 2, wy = (WIN.y0 + WIN.y1) / 2, wh = WIN.y1 - WIN.y0;

// dim warm ceiling light in the hallway; it casts shadows so it can't shine through the walls into the room
const hallX = (HALL.x0 + HALL.x1) / 2, hallZ = (HALL.z0 + HALL.z1) / 2;
box(0.25, 0.04, 0.25, 0xfff1dc, hallX, H - 0.02, hallZ, scene, { emissive: 0xffc88a }).castShadow = false; // fitting
const hallLight = new THREE.PointLight(0xffb070, 2, 0, 2);
hallLight.position.set(hallX, H - 0.15, hallZ);
hallLight.castShadow = true;
hallLight.shadow.mapSize.set(512, 512);
hallLight.shadow.normalBias = 0.02;
scene.add(hallLight);

// window frame with a cross bar; it casts the bar shadows into the sun patch
const wz = (WIN.z0 + WIN.z1) / 2, ww = WIN.z1 - WIN.z0;
for (const [h, d, y, z] of [
  [0.05, ww, WIN.y0 + 0.025, wz], [0.05, ww, WIN.y1 - 0.025, wz],
  [wh, 0.05, wy, WIN.z0 + 0.025], [wh, 0.05, wy, WIN.z1 - 0.025],
  [0.03, ww, wy, wz], [wh, 0.03, wy, wz],
]) box(0.06, h, d, 0xf2f0ea, wallX, y, z, scene);

// sky seen through the window: brighter than white so it reads as daylight after tone mapping,
// and the bake treats it as the sky light coming in. It must not cast shadows: it sits between sun and window.
export const sky = new THREE.Mesh(new THREE.PlaneGeometry(6, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color(36, 42, 51) }));
sky.position.set(W / 2 + 0.8, 1.5, -0.5);
sky.rotation.y = -Math.PI / 2;
scene.add(sky);

// rug: walkable, so not solid
const rug = box(3, 0.01, 2, 0x7a3b3b, 0, 0.005, -1.4, scene, tex('denmin_fabric_02', 0.1, true));
rug.castShadow = false;

// --- furniture ---
const couch = (w, color, extra) => (g) => {
  rbox(w, 0.45, 0.9, 0.05, color, 0, 0.225, 0, g, extra);
  rbox(w, 0.5, 0.2, 0.05, color, 0, 0.7, -0.35, g, extra);
  for (const s of [-1, 1]) rbox(0.15, 0.6, 0.9, 0.05, color, s * (w / 2 - 0.075), 0.3, 0, g, extra);
};
piece(0, -2.5, 0, couch(2.2, 0x1f3d2b, tex('denmin_fabric_02', 0.1, true)));      // sofa against back wall: dark green, denim weave
piece(-2.6, -1.2, Math.PI / 2, couch(0.9, 0x8c6d4f, tex('denmin_fabric_02', 0.1, true))); // armchair facing the table

piece(0, -1.0, 0, (g) => {                               // coffee table
  rbox(1.2, 0.05, 0.6, 0.015, 0xffffff, 0, 0.42, 0, g, tex('wood_table_001', 1.5));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.05, 0.4, 0.05, 0x3b2414, sx * 0.55, 0.2, sz * 0.25, g);
});

piece(0, 2.75, Math.PI, (g) => {                         // TV on a stand, facing the sofa
  rbox(1.8, 0.5, 0.4, 0.02, 0x2b2b2b, 0, 0.25, 0, g);
  rbox(1.4, 0.8, 0.05, 0.01, 0x111111, 0, 0.95, 0, g);
  box(1.32, 0.72, 0.01, 0x0a1a2a, 0, 0.95, 0.03, g, { emissive: 0x1d3b5c });
});

// Builds a group in local space (front faces +z), places it, and makes it solid.
function piece(x, z, rotY, build) {
  const g = new THREE.Group();
  build(g);
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  scene.add(g);
  solid(g);
}

piece(-3.8, 1.5, Math.PI / 2, (g) => {                   // bookshelf on the left wall
  const wood = 0x6b4a2f;
  for (const s of [-1, 1]) box(0.04, 2, 0.35, wood, s * 0.5, 1, 0, g);
  box(1.0, 2, 0.02, wood, 0, 1, -0.165, g);
  const colors = [0x9c2f2f, 0x2f5d9c, 0xd9b44a, 0x3f7d4a, 0xe0dccf, 0x5a3d7a];
  for (let i = 0; i < 5; i++) {
    const y = 0.02 + i * 0.48;
    box(1.0, 0.03, 0.35, wood, 0, y, 0, g);
    if (i === 4) break; // top board only
    for (let x = -0.45, k = i; x < 0.4; k++) {
      const bw = 0.05 + (k % 3) * 0.02, bh = 0.25 + (k % 4) * 0.04;
      box(bw, bh, 0.25, colors[k % colors.length], x + bw / 2, y + 0.015 + bh / 2, 0, g);
      x += bw + 0.01;
    }
  }
});

piece(2.6, -2.5, 0, (g) => {                             // floor lamp
  mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.03), 0x222222, 0, 0.015, 0, g);
  mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.5), 0x222222, 0, 0.75, 0, g);
  const shade = mesh(new THREE.CylinderGeometry(0.15, 0.25, 0.3, 24, 1, true), 0xf3e3c3, 0, 1.55, 0, g,
    { emissive: 0xffc777, emissiveIntensity: 0.6, side: THREE.DoubleSide });
  shade.castShadow = false;
  const bulb = new THREE.PointLight(0xffc777, 6, 0, 2);
  bulb.position.set(0, 1.45, 0);
  g.add(bulb);
});

piece(3.5, 2.5, 0, (g) => {                              // potted plant
  mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.4), 0xb5603a, 0, 0.2, 0, g);
  mesh(new THREE.SphereGeometry(0.4, 16, 12), 0x3e7a3a, 0, 0.75, 0, g);
});

// --- live sun: low, from the window side, so the walls and ceiling leave only a sun patch through the window.
// Its one bounce (and the sky light through the window) is baked into bounce.bin.
// Daylight (sun and sky) is ~15x the lamp: one small window lights the room only dimly, as a camera would see it
// before raising its exposure, and tone mapping rolls off the sun patch and the sky.
export const sun = new THREE.DirectionalLight(0xfff3e0, 120);
sun.position.set(1, 0.65, 0.35).multiplyScalar(10);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.normalBias = 0.02; // the sun now grazes the walls; this stops shadow acne on them
Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 });
scene.add(sun);

// Meshes that carry baked light, in a fixed order: bounce.bin is these meshes' vertices back to back.
export function bakedMeshes() {
  const out = [];
  scene.traverse((o) => o.isMesh && o.material.isMeshStandardMaterial && out.push(o));
  return out;
}
