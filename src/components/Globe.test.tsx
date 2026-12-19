import { render, screen, waitFor } from "@testing-library/react";
import Globe from "./Globe";

function makeContext() {
  const calls: Record<string, jest.Mock> = {};
  return new Proxy(
    {},
    {
      get(target: any, prop: string) {
        if (prop in target) return target[prop];
        return (calls[prop] ??= jest.fn());
      },
      set(target: any, prop: string, value) {
        target[prop] = value;
        return true;
      },
    }
  );
}

let ctx: any;
let reduced = false;

beforeEach(() => {
  reduced = false;
  ctx = makeContext();
  jest
    .spyOn(HTMLCanvasElement.prototype, "getContext")
    .mockImplementation((() => ctx) as any);
  (window as any).matchMedia = jest.fn().mockImplementation((q: string) => ({
    matches: q.includes("reduce") ? reduced : false,
    media: q,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  }));
  jest.spyOn(window, "requestAnimationFrame").mockImplementation((() => 7) as any);
  jest.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
});

afterEach(() => jest.restoreAllMocks());

test("renders canvas with accessible label", () => {
  render(<Globe />);
  expect(
    screen.getByRole("img", { name: /rotating globe centred on kampala/i })
  ).toBeInTheDocument();
});

test("cancels animation frame on unmount", () => {
  const { unmount } = render(<Globe />);
  expect(window.requestAnimationFrame).toHaveBeenCalled();
  unmount();
  expect(window.cancelAnimationFrame).toHaveBeenCalledWith(7);
});

test("draws once and never schedules a frame when prefers-reduced-motion", () => {
  reduced = true;
  render(<Globe />);
  expect(window.requestAnimationFrame).not.toHaveBeenCalled();
  expect(ctx.arc).toHaveBeenCalled();
});

test("removes resize listener on unmount", () => {
  const add = jest.spyOn(window, "addEventListener");
  const remove = jest.spyOn(window, "removeEventListener");
  const { unmount } = render(<Globe />);
  const added = add.mock.calls.filter(([t]) => t === "resize");
  expect(added.length).toBe(1);
  unmount();
  const removed = remove.mock.calls.filter(([t]) => t === "resize");
  expect(removed[0][1]).toBe(added[0][1]);
});

test("redraws with new colours when the theme changes under reduced motion", async () => {
  reduced = true;
  render(<Globe />);
  const before = ctx.arc.mock.calls.length;
  document.documentElement.dataset.theme = "light";
  await waitFor(() => expect(ctx.arc.mock.calls.length).toBeGreaterThan(before));
});
