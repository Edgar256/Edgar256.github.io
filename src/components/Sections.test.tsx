import { render, screen, within } from "@testing-library/react";
import ToolStrip from "./ToolStrip";
import Services from "./Services";
import Experience from "./Experience";

test("ToolStrip lists each tool twice, hiding the copy from assistive tech", () => {
  const { container } = render(<ToolStrip />);
  expect(screen.getAllByText("Docker")).toHaveLength(2);
  const hidden = container.querySelector('[aria-hidden="true"]') as HTMLElement;
  expect(within(hidden).getByText("Docker")).toBeInTheDocument();
});

test("Services renders four headings", () => {
  render(<Services />);
  expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(4);
});

test("Experience renders an ordered list of three jobs", () => {
  const { container } = render(<Experience />);
  const list = container.querySelector("ol") as HTMLElement;
  expect(list.children).toHaveLength(3);
  expect(screen.getByText("Aug 2024 – Present")).toBeInTheDocument();
});
