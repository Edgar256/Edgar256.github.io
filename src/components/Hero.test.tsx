import { render, screen, fireEvent } from "@testing-library/react";
import Hero from "./Hero";

jest.mock("./Globe", () => () => <div data-testid="globe" />);

test("shows availability badge and globe", () => {
  render(<Hero onHire={() => {}} onWork={() => {}} />);
  expect(screen.getByText(/available for freelance work/i)).toBeInTheDocument();
  expect(screen.getByTestId("globe")).toBeInTheDocument();
});

test("buttons call their handlers", () => {
  const onHire = jest.fn();
  const onWork = jest.fn();
  render(<Hero onHire={onHire} onWork={onWork} />);
  fireEvent.click(screen.getByRole("button", { name: /hire me/i }));
  fireEvent.click(screen.getByRole("button", { name: /see my work/i }));
  expect(onHire).toHaveBeenCalledTimes(1);
  expect(onWork).toHaveBeenCalledTimes(1);
});
