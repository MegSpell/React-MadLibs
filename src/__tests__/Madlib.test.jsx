import { render, screen, fireEvent } from "@testing-library/react";
import Madlib from "../components/Madlib";

test("form shows before story, then story appears after submit", () => {
  render(<Madlib />);

  // Initially we should see the form
  expect(screen.getByText(/fill in the blanks/i)).toBeInTheDocument();

  // Fill EVERY input (button is disabled until all are non-empty)
  const inputs = screen.getAllByRole("textbox");
  inputs.forEach((input) => {
    fireEvent.change(input, { target: { value: "test" } });
  });

  // Submit
  const submit = screen.getByRole("button", { name: /create story/i });
  expect(submit).toBeEnabled();
  fireEvent.click(submit);

  // Now the story screen should render
  expect(screen.getByText(/your story/i)).toBeInTheDocument();
});
