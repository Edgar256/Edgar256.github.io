export type LatLon = { lat: number; lon: number };
export type Projected = { x: number; y: number; z: number; visible: boolean };

export const KAMPALA: LatLon = { lat: 0.35, lon: 32.58 };

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

type Vec = [number, number, number];

function toVector({ lat, lon }: LatLon): Vec {
  const la = rad(lat);
  const lo = rad(lon);
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
}

function fromVector([x, y, z]: Vec): LatLon {
  return {
    lat: deg(Math.asin(Math.max(-1, Math.min(1, y)))),
    lon: deg(Math.atan2(x, z)),
  };
}

/**
 * Orthographic projection. rotationLon is the longitude facing the viewer;
 * tilt is how far (degrees) the north pole leans toward the viewer.
 * x is right, y is down, z > 0 faces the viewer.
 */
export function projectPoint(
  p: LatLon,
  rotationLon: number,
  tilt: number,
  radius = 1
): Projected {
  const [vx, vy, vz] = toVector({ lat: p.lat, lon: p.lon - rotationLon });
  const t = rad(tilt);
  const y2 = vy * Math.cos(t) - vz * Math.sin(t);
  const z2 = vy * Math.sin(t) + vz * Math.cos(t);
  return { x: vx * radius, y: -y2 * radius, z: z2, visible: z2 > 0 };
}

/** Points along the great circle from a to b; alt arcs up to 0.25 mid-way. */
export function greatCircle(
  a: LatLon,
  b: LatLon,
  steps: number
): Array<LatLon & { alt: number }> {
  const va = toVector(a);
  const vb = toVector(b);
  const dot = Math.max(-1, Math.min(1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]));
  const omega = Math.acos(dot);
  const out: Array<LatLon & { alt: number }> = [];
  for (let i = 0; i <= steps; i++) {
    const t = steps === 0 ? 0 : i / steps;
    let v: Vec;
    if (omega < 1e-6) {
      v = va;
    } else {
      const s = Math.sin(omega);
      const ka = Math.sin((1 - t) * omega) / s;
      const kb = Math.sin(t * omega) / s;
      v = [ka * va[0] + kb * vb[0], ka * va[1] + kb * vb[1], ka * va[2] + kb * vb[2]];
    }
    const { lat, lon } = fromVector(v);
    out.push({ lat, lon, alt: omega < 1e-6 ? 0 : Math.sin(Math.PI * t) * 0.25 });
  }
  return out;
}
