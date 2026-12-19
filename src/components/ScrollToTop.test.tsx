import { render, screen, fireEvent, act } from "@testing-library/react";
import ScrollToTop from "./ScrollToTop";

function scrollTo(y: number) {
  Object.defineProperty(window, "scrollY", { value: y, configurable: true });
  act(() => {
    window.dispatchEvent(new Event("scroll"));
  });
}

beforeEach(() => {
  window.scrollTo = jest.fn();
  Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
});

test("is hidden while the top of the page is in view", () => {
  render(<ScrollToTop />);
  expect(screen.queryByRole("button", { name: /back to top/i })).not.toBeInTheDocument();
});

test("appears after scrolling down and disappears back at the top", () => {
  render(<ScrollToTop />);
  scrollTo(800);
  expect(screen.getByRole("button", { name: /back to top/i })).toBeInTheDocument();
  scrollTo(0);
  expect(screen.queryByRole("button", { name: /back to top/i })).not.toBeInTheDocument();
});

test("scrolls to the top when clicked", () => {
  render(<ScrollToTop />);
  scrollTo(800);
  fireEvent.click(screen.getByRole("button", { name: /back to top/i }));
  expect(window.scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));
});
