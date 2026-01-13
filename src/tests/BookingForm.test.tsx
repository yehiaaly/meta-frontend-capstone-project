import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import BookingForm from "../components/BookingForm";

import { MemoryRouter } from "react-router-dom";

describe("Unit Test 1", () => {
  test("Renders the BookingForm heading", () => {
    render(
      <MemoryRouter>
        <BookingForm
          availableTimes={[]}
          dispatch={vi.fn()}
          date=""
          setDate={vi.fn()}
        />
      </MemoryRouter>,
    );
    const headingElement = screen.getByText("Enter Your Details");
    expect(headingElement).toBeInTheDocument();
  });
});
