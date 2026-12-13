// Player is a circle of radius r on the floor plane; obstacles are XZ boxes {minX, maxX, minZ, maxZ}.
export function hits(x, z, r, boxes) {
  return boxes.some((b) => {
    const dx = x - Math.max(b.minX, Math.min(x, b.maxX));
    const dz = z - Math.max(b.minZ, Math.min(z, b.maxZ));
    return dx * dx + dz * dz < r * r;
  });
}

// Ray o + t*d ([x, y, z] arrays) against an axis-aligned box. Returns the entry distance t
// (negative when o starts inside) and the face hit as axis 0/1/2 with sign -1/+1, or null on a miss.
export function rayBox(o, d, min, max) {
  let tn = -Infinity, tf = Infinity, axis = 0, sign = 0;
  for (let k = 0; k < 3; k++) {
    if (d[k] === 0) {
      if (o[k] < min[k] || o[k] > max[k]) return null;
      continue;
    }
    let t1 = (min[k] - o[k]) / d[k], t2 = (max[k] - o[k]) / d[k], s = -1;
    if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; s = 1; }
    if (t1 > tn) { tn = t1; axis = k; sign = s; }
    if (t2 < tf) tf = t2;
  }
  return tn <= tf && tf > 0 ? { t: tn, axis, sign } : null;
}

// Each axis is tried separately, so you slide along furniture instead of sticking to it.
export function move(x, z, dx, dz, r, boxes) {
  if (!hits(x + dx, z, r, boxes)) x += dx;
  if (!hits(x, z + dz, r, boxes)) z += dz;
  return [x, z];
}
