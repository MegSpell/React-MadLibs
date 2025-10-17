import { render, screen, fireEvent } from "@testing-library/react";
import MadlibStory from "../components/MadlibStory";

test("renders story text and buttons", () => {
  const mockRestart = jest.fn();
  const mockNew = jest.fn();
  render(
    <MadlibStory
      text="Once upon a time, a dog barked loudly!"
      onRestart={mockRestart}
      onNew={mockNew}
    />
  );

  expect(screen.getByText(/once upon a time/i)).toBeInTheDocument();
  fireEvent.click(screen.getByText(/restart/i));
  expect(mockRestart).toHaveBeenCalled();
});
