import { tidy } from "./text";

test("title-cases all-caps text and keeps acronyms and brands", () => {
  expect(tidy("SIMBA TELECOM E-COMMERCE WEBSITE")).toBe("Simba Telecom E-commerce Website");
  expect(tidy("JS ALGORITHMS")).toBe("JS Algorithms");
  expect(tidy("RAFIKIAPP")).toBe("RafikiApp");
  expect(tidy("MONGODB")).toBe("MongoDB");
  expect(tidy("WORDPRESS")).toBe("WordPress");
});

test("leaves mixed-case text alone", () => {
  expect(tidy("TypeScript")).toBe("TypeScript");
  expect(tidy("Responsive Design")).toBe("Responsive Design");
});
