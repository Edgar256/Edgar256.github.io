import { render, screen, fireEvent } from "@testing-library/react";
import Hero from "./Hero";

test("shows availability badge and portrait", () => {
  render(<Hero onHire={() => {}} />);
  expect(screen.getByText(/open to senior engineering roles/i)).toBeInTheDocument();
  expect(screen.getByRole("img", { name: /portrait of edgar/i })).toBeInTheDocument();
});

test("CV link points at the resume", () => {
  render(<Hero onHire={() => {}} />);
  expect(screen.getByRole("link", { name: /read my cv/i })).toHaveAttribute("href", expect.stringContaining(".pdf"));
});

test("button calls its handler", () => {
  const onHire = jest.fn();
  render(<Hero onHire={onHire} />);
  fireEvent.click(screen.getByRole("button", { name: /get in touch/i }));
  expect(onHire).toHaveBeenCalledTimes(1);
});
