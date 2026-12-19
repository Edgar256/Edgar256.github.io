import { landDots } from "./landDots";

const near = (lat: number, lon: number, r: number) =>
  landDots.some(([a, o]) => Math.abs(a - lat) <= r && Math.abs(o - lon) <= r);

test("has a plausible number of dots", () => {
  expect(landDots.length).toBeGreaterThan(1500);
  expect(landDots.length).toBeLessThan(5000);
});

test("all coordinates are in range", () => {
  for (const [lat, lon] of landDots) {
    expect(lat).toBeGreaterThanOrEqual(-90);
    expect(lat).toBeLessThanOrEqual(90);
    expect(lon).toBeGreaterThanOrEqual(-180);
    expect(lon).toBeLessThanOrEqual(180);
  }
});

test("land near Kampala, open ocean in the south Pacific", () => {
  expect(near(0.35, 32.58, 3)).toBe(true);
  expect(near(-40, -140, 3)).toBe(false);
});
