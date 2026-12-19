import { render, screen, within } from "@testing-library/react";
import ToolStrip from "./ToolStrip";
import Services from "./Services";
import Experience from "./Experience";
import Footer from "./Footer";

jest.mock("./Globe", () => () => <div data-testid="globe" />);

test("ToolStrip lists each tool twice, hiding the copy from assistive tech", () => {
  const { container } = render(<ToolStrip />);
  expect(screen.getAllByText("Docker")).toHaveLength(2);
  const hidden = container.querySelector('[aria-hidden="true"]') as HTMLElement;
  expect(within(hidden).getByText("Docker")).toBeInTheDocument();
});

test("Services renders four headings", () => {
  render(<Services />);
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(4);
  expect(screen.getByTestId("globe")).toBeInTheDocument();
});

test("Experience renders an ordered list of four jobs", () => {
  const { container } = render(<Experience />);
  const list = container.querySelector("ol") as HTMLElement;
  expect(list.children).toHaveLength(4);
  expect(screen.getByRole("heading", { level: 3, name: "Mobile Paradigm Group" })).toBeInTheDocument();
  expect(screen.getByText("Jan 2018 – Sept 2022")).toBeInTheDocument();
  expect(screen.getByText("Aug 2024 – Present")).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 3, name: "ShareCARD" })).toBeInTheDocument();
  expect(screen.getByText("Senior FullStack Software Engineer")).toBeInTheDocument();
  expect(container.querySelectorAll(".job-current")).toHaveLength(1);
  expect(list.children[0]).toHaveClass("job-current");
});

test("Footer shows the seal, the name, links and the copyright line", () => {
  render(<Footer />);
  expect(screen.getByText("Edgar Tinkamanyire")).toBeInTheDocument();
  expect(screen.getByText("Senior FullStack Software Engineer")).toBeInTheDocument();
  expect(screen.getByText(/© \d{4} Edgar Tinkamanyire/)).toBeInTheDocument();
  for (const name of ["GitHub", "LinkedIn", "Email", "CV"]) {
    expect(screen.getByRole("link", { name })).toBeInTheDocument();
  }
});
