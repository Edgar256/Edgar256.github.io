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
  at(`/project/${projects[0].id}`);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    new RegExp(projects[0].name.split(" ")[0], "i")
  );
});

test("shows the summary, role, contribution and a way to the next project", () => {
  at(`/project/${projects[0].id}`);
  const p = projects[0] as any;
  expect(screen.getByText("Role")).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 2, name: /my role/i })).toBeInTheDocument();
  expect(screen.getByText(p.contribution[0])).toBeInTheDocument();
  expect(screen.getByText(p.contribution[p.contribution.length - 1])).toBeInTheDocument();
  expect(screen.queryByText(/show \d+ more/i)).not.toBeInTheDocument();
  const next = screen.getByRole("link", { name: /next project/i });
  expect(next).toHaveAttribute("href", `/project/${projects[1].id}`);
  expect(screen.getByRole("link", { name: /previous project/i })).toHaveAttribute(
    "href",
    `/project/${projects[projects.length - 1].id}`
  );
});

test("nav links back to the work grid and to contact", () => {
  at(`/project/${projects[0].id}`);
  expect(screen.getAllByRole("link", { name: /all work/i })[0]).toHaveAttribute("href", "/#work");
  expect(screen.getByRole("button", { name: /get in touch/i })).toBeInTheDocument();
});

test("links to the mobile app code when a project has a separate repository", () => {
  const p = (projects as any[]).find((x) => x.mobileCodeURL);
  at(`/project/${p.id}`);
  expect(screen.getByRole("link", { name: /mobile app code/i })).toHaveAttribute("href", p.mobileCodeURL);
});
