import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";
import AppLayout from "./components/layout/AppLayout";
import Loading from "./components/layout/Loading";

const Home = lazy(() => import("./pages/Home"));
const BookingPage = lazy(() => import("./pages/BookingPage"));
const ConfirmedBooking = lazy(() => import("./pages/ConfirmedBooking"));
const MenuPage = lazy(() => import("./pages/MenuPage"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<Loading />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: "/booking",
        element: (
          <Suspense fallback={<Loading />}>
            <BookingPage />
          </Suspense>
        ),
      },
      {
        path: "/booking-confirmation",
        element: (
          <Suspense fallback={<Loading />}>
            <ConfirmedBooking />
          </Suspense>
        ),
      },
      {
        path: "/menu",
        element: (
          <Suspense fallback={<Loading />}>
            <MenuPage />
          </Suspense>
        ),
      },
    ],
  },
]);
