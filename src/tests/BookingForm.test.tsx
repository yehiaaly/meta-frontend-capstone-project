import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import BookingForm from "../components/BookingForm/BookingForm";

import { MemoryRouter } from "react-router-dom";

describe("First Unit Test", () => {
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

describe("Third Unit Test: Booking Form Validation & Behavior", () => {
  const mockDispatch = vi.fn();
  const mockSetDate = vi.fn();
  const availableTimes = ["17:00", "18:00", "19:00"];

  const renderComponent = () =>
    render(
      <MemoryRouter>
        <BookingForm
          availableTimes={availableTimes}
          dispatch={mockDispatch}
          date="2026-01-13"
          setDate={mockSetDate}
        />
      </MemoryRouter>,
    );

  test("Submit button is disabled by default and shows instruction alert", () => {
    renderComponent();
    const submitBtn = screen.getByRole("button", {
      name: /confirm reservation/i,
    });
    expect(submitBtn).toBeDisabled();
    expect(screen.getByText("Fill in the Form Details")).toBeInTheDocument();
  });

  test("Name input filters out numbers", () => {
    renderComponent();
    const nameInput = screen.getByLabelText(/full name/i);

    // Simulate typing "John123"
    fireEvent.change(nameInput, { target: { value: "John123" } });

    // Expect only "John"
    expect(nameInput).toHaveValue("John");
  });

  test("Phone input filters out non-numeric characters", () => {
    renderComponent();
    const phoneInput = screen.getByLabelText(/phone number/i);

    // Simulate typing "abc123def"
    fireEvent.change(phoneInput, { target: { value: "abc123def" } });

    // Expect only "123"
    expect(phoneInput).toHaveValue("123");
  });

  test("Form becomes valid and submit enabled only when all fields are correct", () => {
    renderComponent();
    const submitBtn = screen.getByRole("button", {
      name: /confirm reservation/i,
    });
    const nameInput = screen.getByLabelText(/full name/i);
    const phoneInput = screen.getByLabelText(/phone number/i);
    const timeSelect = screen.getByLabelText(/available hours/i);

    // 1. Fill Name (Valid)
    fireEvent.change(nameInput, { target: { value: "John Doe" } });
    expect(submitBtn).toBeDisabled(); // Phone & Time missing

    // 2. Fill Phone (Invalid length)
    fireEvent.change(phoneInput, { target: { value: "123" } });
    expect(submitBtn).toBeDisabled();

    // 3. Fill Phone (Valid)
    fireEvent.change(phoneInput, { target: { value: "0123456789" } });
    expect(submitBtn).toBeDisabled(); // Time missing

    // 4. Select Time
    fireEvent.change(timeSelect, { target: { value: "17:00" } });

    // Now it should be enabled!
    expect(submitBtn).not.toBeDisabled();
    expect(screen.getByText("Success")).toBeInTheDocument();
  });
});
