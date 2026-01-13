import BookingForm from "../components/BookingForm/BookingForm";
import restaurant from "../assets/restaurant-food.png";
import { useReducer, useState } from "react";

import {
  updateTimes,
  initializeTimes,
} from "../components/BookingForm/bookingReducer";

const BookingPage = () => {
  const [date, setDate] = useState("");

  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    [],
    initializeTimes,
  );

  return (
    <>
      <div
        className="hero outline-primary min-h-screen outline-4"
        style={{
          backgroundImage: `url(${restaurant})`,
        }}
      >
        <div className="hero-overlay bg-base-100 lg:bg-primary/50"></div>
        <div className="hero-content w-full max-w-xl flex-col p-8">
          <h1 className="sr-only">Reserve a Table</h1>
          <BookingForm
            availableTimes={availableTimes}
            dispatch={dispatch}
            date={date}
            setDate={setDate}
          />
        </div>
      </div>
    </>
  );
};

export default BookingPage;
