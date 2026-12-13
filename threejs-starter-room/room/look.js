// How the room is rendered: renderer settings, textures and the baked light.
// Shared by the walk-around page (main.js) and the film (film.js) so both look the same.
import * as THREE from 'three';
import { scene, bakedMeshes } from './room.js';

// Adds the stored irradiance to each surface's indirect light, the same slot three.js uses for a lightmap.
const addBounce = (s) => {
  s.vertexShader = s.vertexShader
    .replace('#include <common>', '#include <common>\nattribute vec3 bounce;\nvarying vec3 vBounce;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvBounce = bounce;');
  s.fragmentShader = s.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vBounce;')
    .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\nirradiance += vBounce;');
};

// Resolves once every texture has loaded, so nothing is drawn with black surfaces.
export async function dress(renderer) {
  renderer.shadowMap.enabled = true;
  renderer.toneMapping = THREE.AgXToneMapping; // lets the bright sky and sun patch roll off instead of clipping

  // --- textures (see tex() in room.js); one GPU texture per file, shared by every mesh that uses it ---
  const textures = new THREE.LoadingManager();
  const allLoaded = new Promise((resolve) => (textures.onLoad = resolve));
  const loader = new THREE.TextureLoader(textures), loaded = new Map();
  function load(file, tile, srgb) {
    if (!loaded.has(file)) {
      const t = loader.load(file);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(1 / tile, 1 / tile);
      t.anisotropy = renderer.capabilities.getMaxAnisotropy();
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      loaded.set(file, t);
    }
    return loaded.get(file);
  }
  scene.traverse((o) => {
    const u = o.material?.userData;
    if (!u?.tex) return;
    const f = `./textures/${u.tex}_`;
    if (!u.detail) o.material.map = load(f + 'diff_1k.jpg', u.tile, true);
    o.material.normalMap = load(f + 'nor_gl_1k.jpg', u.tile);
    o.material.roughnessMap = load(f + 'rough_1k.jpg', u.tile);
  });

  // --- baked one-bounce daylight (made by `npm run bake`) ---
  const baked = await fetch('./bounce.bin').then((r) => (r.ok ? r.arrayBuffer() : null)).catch(() => null);
  const meshes = bakedMeshes();
  const floats = meshes.reduce((n, m) => n + m.geometry.attributes.position.count * 3, 0);
  if (baked?.byteLength === floats * 4) {
    let off = 0;
    for (const m of meshes) {
      const n = m.geometry.attributes.position.count * 3;
      m.geometry.setAttribute('bounce', new THREE.BufferAttribute(new Float32Array(baked, off * 4, n), 3));
      m.material.onBeforeCompile = addBounce;
      off += n;
    }
  } else {
    console.warn('bounce.bin is missing or no longer matches the room; run `npm run bake`. Using flat fill light.');
    scene.add(new THREE.HemisphereLight(0xfff6e8, 0x40302a, 1.2));
  }

  await allLoaded;
}
