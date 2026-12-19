import { render, screen, fireEvent, act } from "@testing-library/react";
import Pipeline from "./Pipeline";
import { pipelineSteps } from "../data/pipeline";

beforeEach(() => {
  jest.useFakeTimers();
  (window as any).matchMedia = jest.fn().mockImplementation(() => ({ matches: false }));
});

afterEach(() => jest.useRealTimers());

test("shows every stage and starts on the first", () => {
  render(<Pipeline />);
  for (const s of pipelineSteps) {
    expect(screen.getByRole("button", { name: s.label })).toBeInTheDocument();
  }
  expect(screen.getByRole("button", { name: "Commit" })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("heading", { level: 3, name: pipelineSteps[0].title })).toBeInTheDocument();
});

test("clicking a stage shows its details", () => {
  render(<Pipeline />);
  fireEvent.click(screen.getByRole("button", { name: "Deploy" }));
  expect(screen.getByRole("heading", { level: 3, name: /repeatable releases/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Deploy" })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByText("Ansible")).toBeInTheDocument();
});

test("keeps advancing by itself, even after the visitor picks a stage", () => {
  render(<Pipeline />);
  act(() => {
    jest.advanceTimersByTime(3600);
  });
  expect(screen.getByRole("button", { name: "Review" })).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(screen.getByRole("button", { name: "Test" }));
  act(() => {
    jest.advanceTimersByTime(3000);
  });
  expect(screen.getByRole("button", { name: "Test" })).toHaveAttribute("aria-pressed", "true");
  act(() => {
    jest.advanceTimersByTime(1000);
  });
  expect(screen.getByRole("button", { name: "Secure" })).toHaveAttribute("aria-pressed", "true");
});

test("wraps from the last stage to the first", () => {
  render(<Pipeline />);
  fireEvent.click(screen.getByRole("button", { name: "Monitor" }));
  act(() => {
    jest.advanceTimersByTime(3600);
  });
  expect(screen.getByRole("button", { name: "Commit" })).toHaveAttribute("aria-pressed", "true");
});

test("pauses while the mouse is over the section", () => {
  const { container } = render(<Pipeline />);
  fireEvent.mouseEnter(container.querySelector(".container") as Element);
  act(() => {
    jest.advanceTimersByTime(20000);
  });
  expect(screen.getByRole("button", { name: "Commit" })).toHaveAttribute("aria-pressed", "true");
  fireEvent.mouseLeave(container.querySelector(".container") as Element);
  act(() => {
    jest.advanceTimersByTime(3600);
  });
  expect(screen.getByRole("button", { name: "Review" })).toHaveAttribute("aria-pressed", "true");
});

test("stays still when the visitor prefers reduced motion", () => {
  (window as any).matchMedia = jest.fn().mockImplementation(() => ({ matches: true }));
  render(<Pipeline />);
  act(() => {
    jest.advanceTimersByTime(20000);
  });
  expect(screen.getByRole("button", { name: "Commit" })).toHaveAttribute("aria-pressed", "true");
});
