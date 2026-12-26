import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Work from "./Work";
import projects from "../data/projects";

const matches = (key: string) =>
  projects.filter((p) => p.tech.some((t) => t.toLowerCase().includes(key.toLowerCase())));

test("shows every project by default", () => {
  render(<MemoryRouter><Work /></MemoryRouter>);
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(projects.length);
});

test("filter chip narrows the list and reports its pressed state", () => {
  render(<MemoryRouter><Work /></MemoryRouter>);
  const chip = screen.getByRole("button", { name: "WordPress" });
  fireEvent.click(chip);
  const expected = matches("WORDPRESS").length;
  expect(expected).toBeLessThan(projects.length);
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(expected);
  expect(chip).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(screen.getByRole("button", { name: "All" }));
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(projects.length);
});

test.each(["AI", "Machine Learning", "Python"])("the %s filter shows matching projects", (name) => {
  render(<MemoryRouter><Work /></MemoryRouter>);
  fireEvent.click(screen.getByRole("button", { name }));
  const expected = projects.filter((p) => p.tech.includes(name.toUpperCase())).length;
  expect(expected).toBeGreaterThan(0);
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(expected);
});
