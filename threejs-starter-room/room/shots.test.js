// Checks the film's camera never passes through anything: at 10 points per frame it must be in open space
// (room, doorway or hallway) and more than MARGIN from every object's bounding box.
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { scene, sky, AIR } from './room.js';
import { cameraAt, FPS, FRAMES } from './shots.js';

const MARGIN = 0.2; // well beyond the lens's 5 cm near plane, so nothing gets clipped either
const STEPS = 10;

scene.updateMatrixWorld(true);
const solids = [];
scene.traverse((o) => {
  if (o.isMesh && o !== sky) solids.push({ box: new THREE.Box3().setFromObject(o), where: o.getWorldPosition(new THREE.Vector3()) });
});

const p = new THREE.Vector3();
let closest = { d: Infinity };
for (let i = 0; i < FRAMES * STEPS; i++) {
  const frame = i / STEPS;
  p.fromArray(cameraAt(frame / FPS).position);
  const open = AIR.some(([mn, mx]) => p.x >= mn[0] && p.x <= mx[0] && p.y >= mn[1] && p.y <= mx[1] && p.z >= mn[2] && p.z <= mx[2]);
  assert.ok(open, `frame ${frame}: camera at ${p.toArray()} is outside the room and hallway`);
  for (const s of solids) {
    const d = s.box.distanceToPoint(p);
    if (d < closest.d) closest = { d, frame, at: s.where.toArray().map((v) => v.toFixed(2)) };
  }
}
assert.ok(closest.d > MARGIN, `frame ${closest.frame}: camera is ${closest.d.toFixed(3)} m from the object at (${closest.at})`);
console.log(`camera path clear: closest approach ${closest.d.toFixed(2)} m, at frame ${closest.frame}, to the object at (${closest.at})`);
