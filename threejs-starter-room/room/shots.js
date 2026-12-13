// The film's camera: three 5-second shots with hard cuts between them. Each one eases in and out,
// so it starts and stops slowly. Positions and look-at points are in metres (see room.js for the layout).
export const FPS = 30, SECONDS = 15, FRAMES = FPS * SECONDS, FOV = 50;

export const SHOTS = [
  // 1. drift toward the window, the sun patch on the floor in front of it
  { from: [-0.6, 1.25, 1.6], to: [0.9, 1.1, 0.7], lookFrom: [3.2, 0.7, -1.3], lookTo: [3.4, 0.9, -1.0] },
  // 2. slow slide past the coffee table, onto the sofa
  { from: [-1.9, 1.35, 0.9], to: [-0.5, 1.2, 1.3], lookFrom: [0.2, 0.6, -2.3], lookTo: [-0.3, 0.6, -2.3] },
  // 3. pull back out through the doorway into the hallway, still looking into the room
  // (aimed almost straight back through the doorway, so the doorway frames the room once the camera is in the hallway)
  { from: [-2.5, 1.5, 1.8], to: [-2.5, 1.5, 5.4], lookFrom: [-1.2, 0.9, -2.0], lookTo: [-1.6, 1.0, -2.2] },
];

const LEN = SECONDS / SHOTS.length;
const ease = (u) => u * u * (3 - 2 * u);
const lerp = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);

export function cameraAt(t) {
  const shot = Math.min(SHOTS.length - 1, Math.floor(t / LEN));
  const u = ease(Math.min(1, Math.max(0, (t - shot * LEN) / LEN)));
  const s = SHOTS[shot];
  return { shot, position: lerp(s.from, s.to, u), target: lerp(s.lookFrom, s.lookTo, u) };
}
