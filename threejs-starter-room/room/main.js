import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';
import { move } from './collision.js';
import { scene, colliders } from './room.js';
import { dress } from './look.js';

const EYE = 1.6, RADIUS = 0.3, SPEED = 2.5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.05, 50);
camera.position.set(0, EYE, 1);

// --- controls ---
const controls = new PointerLockControls(camera, document.body);
const hint = document.getElementById('hint');
hint.addEventListener('click', () => controls.lock());
controls.addEventListener('lock', () => hint.classList.add('hidden'));
controls.addEventListener('unlock', () => hint.classList.remove('hidden'));

const keys = new Set();
addEventListener('keydown', (e) => keys.add(e.code));
addEventListener('keyup', (e) => keys.delete(e.code));
addEventListener('blur', () => keys.clear()); // avoid stuck keys after alt-tab

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

await dress(renderer); // drawing starts once textures are in, so surfaces never show black

const fwd = new THREE.Vector3(), right = new THREE.Vector3();
let last = 0;
renderer.setAnimationLoop((t) => {
  const dt = Math.min((t - last) / 1000, 0.05); // cap so a lag spike can't tunnel through furniture
  last = t;
  const f = keys.has('KeyW') - keys.has('KeyS');
  const s = keys.has('KeyD') - keys.has('KeyA');
  if (controls.isLocked && (f || s)) {
    camera.getWorldDirection(fwd);
    fwd.y = 0;
    fwd.normalize();
    right.crossVectors(fwd, camera.up);
    const step = (SPEED * dt) / Math.hypot(f, s);
    const p = camera.position;
    [p.x, p.z] = move(p.x, p.z, (fwd.x * f + right.x * s) * step, (fwd.z * f + right.z * s) * step, RADIUS, colliders);
  }
  renderer.render(scene, camera);
});
