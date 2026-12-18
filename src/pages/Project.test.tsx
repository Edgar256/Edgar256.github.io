import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import Project from "./Project";
import projects from "../data/projects";
import { ThemeProvider } from "../contexts/ContextProvider";

jest.mock("react-simple-image-slider", () => () => <div data-testid="slider" />);

beforeEach(() => {
  window.scrollTo = jest.fn();
});

const at = (path: string) =>
  render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/project/:id" element={<Project />} />
        </Routes>
      </MemoryRouter>
    </ThemeProvider>
  );

test("unknown project id shows a not-found message and a way home", () => {
  at("/project/999");
  expect(screen.getByText(/project not found/i)).toBeInTheDocument();
  const links = screen.getAllByRole("link", { name: /back to home/i });
  expect(links.length).toBeGreaterThan(0);
  links.forEach((l) => expect(l).toHaveAttribute("href", "/"));
});

test("known project id shows its name", () => {
  at("/project/1");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    new RegExp(projects[0].name.split(" ")[0], "i")
  );
});
