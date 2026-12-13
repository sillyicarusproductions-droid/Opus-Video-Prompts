// Renders each frame of the film at an exact time (not real time, so a slow machine can't drop frames)
// and posts it to film-server.js, which saves it. ?frames=75,225,420 renders just those frames.
import * as THREE from 'three';
import { scene } from './room.js';
import { dress } from './look.js';
import { cameraAt, FPS, FRAMES, FOV } from './shots.js';

const post = (path, body) => fetch(path, { method: 'POST', body });
addEventListener('error', (e) => post('/log', `error: ${e.message}`));
addEventListener('unhandledrejection', (e) => post('/log', `error: ${e.reason}`));

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(1920, 1080);
document.body.appendChild(renderer.domElement);
const camera = new THREE.PerspectiveCamera(FOV, 1920 / 1080, 0.05, 50);

await dress(renderer);

const list = new URLSearchParams(location.search).get('frames');
const frames = list ? list.split(',').map(Number) : [...Array(FRAMES).keys()];
for (const f of frames) {
  const { position, target } = cameraAt(f / FPS);
  camera.position.fromArray(position);
  camera.lookAt(...target);
  renderer.render(scene, camera);
  const jpg = await new Promise((resolve) => renderer.domElement.toBlob(resolve, 'image/jpeg', 0.95));
  await post(`/frame/${f}`, jpg);
}
await post('/done', '');
