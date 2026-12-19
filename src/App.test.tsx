import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("./components/Globe", () => () => <div data-testid="globe" />);

beforeEach(() => {
  (window as any).gtag = jest.fn();
  window.scrollTo = jest.fn();
});

test("landing page shows the hero and every section", () => {
  window.history.pushState({}, "", "/");
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/agile teams that ship/i);
  expect(screen.getByText(/open to senior engineering roles/i)).toBeInTheDocument();
  for (const name of [/^how i work$/i, /selected work/i, /^experience$/i, /^reviews$/i, /let's work together/i]) {
    expect(screen.getByRole("heading", { level: 2, name })).toBeInTheDocument();
  }
});

test("unknown route shows the 404 message", () => {
  window.history.pushState({}, "", "/nope");
  render(<App />);
  expect(screen.getByText(/page not found/i)).toBeInTheDocument();
});
