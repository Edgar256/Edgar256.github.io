import { services, experience, navItems, tools } from "./site";

test("has four services and each proof uses only a CV number", () => {
  expect(services).toHaveLength(4);
  for (const s of services) {
    if (s.proof) expect(s.proof).toMatch(/35%|40%|30%|20%/);
  }
});

test("experience has three entries, newest first", () => {
  expect(experience).toHaveLength(3);
  expect(experience.map((e) => e.company)).toEqual([
    "ShareCARD",
    "Simba Group Limited",
    "Pixabits Group Limited",
  ]);
});

test("nav ids are unique and tools are listed", () => {
  const ids = navItems.map((n) => n.id);
  expect(new Set(ids).size).toBe(ids.length);
  expect(tools.length).toBeGreaterThan(10);
});
