import { createBrowserRouter } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import Home from "./components/Home";
import BookingPage from "./components/BookingPage";
import ConfirmedBooking from "./components/ConfirmedBooking";
import MenuPage from "./components/MenuPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/booking",
        element: <BookingPage />,
      },
      {
        path: "/booking-confirmation",
        element: <ConfirmedBooking />,
      },
      {
        path: "/menu",
        element: <MenuPage />,
      },
    ],
  },
]);
