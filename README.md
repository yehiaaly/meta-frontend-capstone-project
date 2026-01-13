# 🍋 Little Lemon Restaurant

A modern, responsive table reservation web application for Little Lemon Restaurant built with **React**, **TypeScript**, and **Tailwind CSS**. This project features a sleek, accessible booking form with real-time availability management, client-side validation, and performance optimizations.

![Little Lemon Home](public/preview-home.png)
![Little Lemon Booking](public/preview-booking.png)
![Little Lemon Confirmed](public/preview-confirmed.png)

## 🚀 Live Demo

Check out the live demo here: **[Little Lemon Demo](https://meta-frontend-capstone-project.pages.dev/)**

## ✨ Features

- **Dynamic Booking System**: Real-time state management using `useReducer` to handle available time slots based on selected dates.
- **Robust Validation**: Comprehensive client-side form validation ensuring data integrity for user details and reservation constraints.
- **Performance Optimized**: Implements **React Lazy Loading** for route code-splitting and optimized assets (Next-Gen formats) for sub-second load times.
- **Progressive Web App (PWA)**: Installable on mobile devices with offline capabilities, `manifest.json`, and service worker support.
- **Accessible Design (a11y)**: Semantically structured HTML with `aria-labels`, proper contrast, and keyboard navigation support.
- **Responsive Layout**: Mobile-first design built with **Tailwind CSS** and **DaisyUI** components.

## 🛠️ Built With

- **Core**: [React 19](https://react.dev/), TypeScript
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/), [DaisyUI](https://daisyui.com/)
- **Routing**: [React Router DOM](https://reactrouter.com/)
- **Testing**: [Vitest](https://vitest.dev/), React Testing Library

## 🏁 Getting Started

Follow these steps to set up the project locally:

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/yehiaaly/meta-frontend-capstone-project.git
    cd meta-frontend-capstone-project
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Run the development server:**

    ```bash
    npm run dev
    ```

4.  **Run tests:**
    ```bash
    npm test
    ```

## 📄 Documentation

### Usage Example

Here's how the core `BookingForm` component is implemented:

```tsx
import { useReducer, useState } from "react";
import BookingForm from "./components/BookingForm/BookingForm";
import {
  updateTimes,
  initializeTimes,
} from "./components/BookingForm/bookingReducer";

const App = () => {
  const [date, setDate] = useState("");
  // Manages available times based on date selection
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    [],
    initializeTimes,
  );

  return (
    <BookingForm
      availableTimes={availableTimes}
      dispatch={dispatch}
      date={date}
      setDate={setDate}
    />
  );
};
```

### Prop Documentation

| Prop             | Type                     | Description                                          |
| :--------------- | :----------------------- | :--------------------------------------------------- |
| `availableTimes` | `string[]`               | List of available time slots for the selected date.  |
| `dispatch`       | `React.Dispatch`         | Reducer dispatch function to update available times. |
| `date`           | `string`                 | Currently selected date (YYYY-MM-DD).                |
| `setDate`        | `(date: string) => void` | Function to update the selected date state.          |

### Project Structure

```text
src/
├── assets/             # Optimized images and icons
├── components/         # Reusable UI components
│   ├── BookingForm/    # Booking logic & reducer
│   ├── content/        # Content sections (Hero, Specials, About)
│   └── layout/         # Layout components (Navbar, Footer)
├── pages/              # Route Page Components
│   ├── Home.tsx
│   ├── BookingPage.tsx
│   ├── ConfirmedBooking.tsx
│   └── MenuPage.tsx
├── tests/              # Unit and integration tests
├── utils/              # Utility functions
├── App.tsx             # Root Layout
├── router.tsx          # Router Configuration (Lazy Loading)
└── main.tsx            # Entry point
```
