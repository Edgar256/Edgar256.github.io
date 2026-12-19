import { projectPoint, greatCircle, KAMPALA } from "./globe";

test("point at the centre longitude projects to the middle, facing viewer", () => {
  const p = projectPoint({ lat: 0, lon: 40 }, 40, 0);
  expect(p.x).toBeCloseTo(0);
  expect(p.y).toBeCloseTo(0);
  expect(p.z).toBeCloseTo(1);
  expect(p.visible).toBe(true);
});

test("90 degrees east sits on the right limb", () => {
  const p = projectPoint({ lat: 0, lon: 130 }, 40, 0);
  expect(p.x).toBeCloseTo(1);
  expect(p.z).toBeCloseTo(0);
});

test("far side is not visible", () => {
  expect(projectPoint({ lat: 0, lon: 220 }, 40, 0).visible).toBe(false);
});

test("north pole is at the top with no tilt", () => {
  expect(projectPoint({ lat: 90, lon: 0 }, 0, 0).y).toBeCloseTo(-1);
});

test("radius scales the projected position", () => {
  const p = projectPoint({ lat: 0, lon: 130 }, 40, 0, 1.2);
  expect(p.x).toBeCloseTo(1.2);
});

test("tilt leans the north pole toward the viewer", () => {
  const p = projectPoint({ lat: 90, lon: 0 }, 0, 20);
  expect(p.y).toBeCloseTo(-Math.cos((20 * Math.PI) / 180));
  expect(p.z).toBeGreaterThan(0);
});

test("greatCircle returns steps+1 points with grounded endpoints and a raised middle", () => {
  const a = KAMPALA;
  const b = { lat: 51.5, lon: -0.12 };
  const pts = greatCircle(a, b, 20);
  expect(pts).toHaveLength(21);
  expect(pts[0].lat).toBeCloseTo(a.lat);
  expect(pts[0].lon).toBeCloseTo(a.lon);
  expect(pts[0].alt).toBe(0);
  expect(pts[20].lat).toBeCloseTo(b.lat);
  expect(pts[20].lon).toBeCloseTo(b.lon);
  expect(pts[20].alt).toBeCloseTo(0);
  expect(pts[10].alt).toBeGreaterThan(0.2);
});

test("greatCircle with identical endpoints stays finite", () => {
  const pts = greatCircle(KAMPALA, KAMPALA, 5);
  for (const p of pts) {
    expect(Number.isFinite(p.lat)).toBe(true);
    expect(Number.isFinite(p.lon)).toBe(true);
    expect(Number.isFinite(p.alt)).toBe(true);
  }
});
