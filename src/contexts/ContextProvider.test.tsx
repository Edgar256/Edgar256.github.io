import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeProvider, useThemeContext } from "./ContextProvider";

function Probe() {
  const { isDark, toggleTheme } = useThemeContext();
  return (
    <button onClick={toggleTheme}>{isDark ? "dark" : "light"}</button>
  );
}

beforeEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
});

test("defaults to dark and sets data-theme", () => {
  render(
    <ThemeProvider>
      <Probe />
    </ThemeProvider>
  );
  expect(screen.getByText("dark")).toBeInTheDocument();
  expect(document.documentElement.dataset.theme).toBe("dark");
});

test('toggle switches to light and persists "light"', () => {
  render(
    <ThemeProvider>
      <Probe />
    </ThemeProvider>
  );
  fireEvent.click(screen.getByRole("button"));
  expect(screen.getByText("light")).toBeInTheDocument();
  expect(document.documentElement.dataset.theme).toBe("light");
  expect(localStorage.getItem("theme")).toBe("light");
});

test('ignores invalid stored value "banana" and uses dark', () => {
  localStorage.setItem("theme", "banana");
  render(
    <ThemeProvider>
      <Probe />
    </ThemeProvider>
  );
  expect(screen.getByText("dark")).toBeInTheDocument();
  expect(document.documentElement.dataset.theme).toBe("dark");
});
