# 🍋 Little Lemon Restaurant

A modern, responsive table reservation web application for Little Lemon Restaurant. This project features a sleek, accessible booking form with real-time availability management and client-side validation.

![Little Lemon Home Page](./public/home-preview.png)
![Little Lemon Booking Form](./public/booking-preview.png)

## 🚀 Live Demo

Check out the live demo here: [Little Lemon Demo](https://meta-frontend-capstone-project.pages.dev/)

## ✨ Features

- **Dynamic Booking Form**: Real-time state management using `useReducer` to handle available time slots.
- **Robust Validation**: Client-side form validation ensuring data integrity for names, phone numbers, and dates.
- **Accessible Design**: Semantically structured HTML with ARIA labels for inclusive user experience.
- **Responsive Layout**: Mobile-first design built with Tailwind CSS and DaisyUI.
- **Unit Testing**: Comprehensive test coverage using Vitest and React Testing Library.

## 🛠️ Built With

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [DaisyUI](https://daisyui.com/)
- **Languages**: TypeScript
- **Testing**: [Vitest](https://vitest.dev/)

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

Here's how to use the `BookingForm` component in your application:

```tsx
import { useReducer, useState } from "react";
import BookingForm from "./components/BookingForm/BookingForm";
import {
  updateTimes,
  initializeTimes,
} from "./components/BookingForm/bookingReducer";

const App = () => {
  const [date, setDate] = useState("");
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
| `setDate`        | `(date: string) => void` | Function to update the selected date.                |

### Project Structure

```
src/
├── assets/          # Static assets (images, fonts)
├── components/      # Reusable UI components
│   ├── BookingForm/ # Booking feature logic
│   │   ├── BookingForm.tsx
│   │   └── bookingReducer.ts
│   ├── About.tsx
│   ├── AppLayout.tsx
│   ├── BookingPage.tsx
│   ├── ConfirmedBooking.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Home.tsx
│   ├── Navbar.tsx
│   ├── Specials.tsx
│   └── Testmonials.tsx
├── tests/           # Unit and integration tests
│   ├── BookingForm.test.tsx
│   ├── BookingPage.test.ts
│   └── setup.ts
├── utils/           # Utility functions
│   └── api.ts
├── App.css          # Global styles
├── App.tsx          # Main application component
├── index.css        # Tailwind/Global CSS
├── main.tsx         # Entry point
└── router.tsx       # Routing configuration
```
