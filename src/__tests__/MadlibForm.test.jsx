import { render, screen } from "@testing-library/react";
import MadlibForm from "../components/MadlibForm";

test("renders input fields and submit button", () => {
  const mockFields = [
    { name: "noun", label: "Noun" },
    { name: "verb", label: "Verb" },
    { name: "adjective", label: "Adjective" },
  ];

  render(<MadlibForm fields={mockFields} onSubmit={jest.fn()} />);

  mockFields.forEach(({ label }) => {
    expect(screen.getByLabelText(new RegExp(label, "i"))).toBeInTheDocument();
  });

  expect(
    screen.getByRole("button", { name: /create story/i })
  ).toBeInTheDocument();
});
