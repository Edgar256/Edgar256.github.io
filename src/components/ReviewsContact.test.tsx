import { render, screen } from "@testing-library/react";
import Reviews from "./Reviews";
import Contact from "./Contact";
import { reviews } from "../data/reviews";

test("both reviews render in full with avatar alt text", () => {
  render(<Reviews />);
  expect(reviews).toHaveLength(2);
  for (const r of reviews) {
    expect(screen.getByText(r.author)).toBeInTheDocument();
    expect(screen.getByText(r.comment)).toBeInTheDocument();
    expect(screen.getByAltText(r.author)).toBeInTheDocument();
  }
});

test("contact shows channels and the form fields", () => {
  render(<Contact />);
  expect(screen.getByRole("link", { name: /tinka\.edgar@gmail\.com/i })).toHaveAttribute(
    "href",
    "mailto:tinka.edgar@gmail.com"
  );
  expect(screen.getByRole("link", { name: /linkedin/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /github/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /stack overflow/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /codewars/i })).toBeInTheDocument();
  expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/telephone/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/message title/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/message body/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /send message/i })).toBeInTheDocument();
});

test("phone has a country code selector defaulting to Uganda", () => {
  render(<Contact />);
  const select = screen.getByRole("combobox", { name: /country code/i }) as HTMLSelectElement;
  expect(select.value).toBe("UG");
  expect(select.selectedOptions[0]).toHaveTextContent("Uganda (+256)");
  expect(screen.getByLabelText(/telephone/i)).toBeInTheDocument();
});
