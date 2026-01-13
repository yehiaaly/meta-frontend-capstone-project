import { useState } from "react";
import { FaUser } from "react-icons/fa";
import { GoDash } from "react-icons/go";
import { FaPlus } from "react-icons/fa6";
import { IoMdInformationCircle } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

// Helper Functions
const getTodayDate = () => new Date().toISOString().split("T")[0];

const getTomorrowDate = () => {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
};

const getMaxDate = () => {
  const today = new Date();
  const maxDate = new Date(today);
  maxDate.setDate(maxDate.getDate() + 7);
  return maxDate.toISOString().split("T")[0];
};

interface BookingFormProps {
  availableTimes: string[];
  dispatch: React.Dispatch<{ type: string; date: string }>;
  date: string;
  setDate: (date: string) => void;
}

// Main Component
const BookingForm = ({
  availableTimes,
  dispatch,
  date,
  setDate,
}: BookingFormProps) => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [guests, setGuests] = useState(1);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [timeSelected, setTimeSelected] = useState("");
  const [loading, setLoading] = useState(false);

  const todayStr = getTodayDate();
  const tomorrowStr = getTomorrowDate();
  const maxDateStr = getMaxDate();

  const handleDateChange = (newDate: string) => {
    setDate(newDate);
    dispatch({ type: "UPDATE_TIMES", date: newDate });
  };

  const handleDateButtonClick = (val: "today" | "tomorrow") => {
    if (val === "today") handleDateChange(todayStr);
    if (val === "tomorrow") handleDateChange(tomorrowStr);
  };

  const incrementGuests = () => {
    setGuests((prev) => Math.min(prev + 1, 10));
  };

  const decrementGuests = () => {
    setGuests((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setLoading(true);

    await new Promise((res) => setTimeout(res, 1000));

    navigate("/booking-confirmation", {
      state: { confirmed: true, date, time: timeSelected, guests },
    });
  };

  const isValid =
    name.length >= 3 && phone.length === 10 && timeSelected !== "";

  return (
    <>
      <form
        className="card bg-base-300 w-full max-w-4xl p-6 shadow-xl md:p-10"
        aria-labelledby="booking-form-title"
        onSubmit={handleSubmit}
      >
        <h2 id="booking-form-title" className="card-title mb-6 text-4xl">
          Enter Your Details
        </h2>
        <div className="flex flex-col gap-6">
          {/* Section: Personal Information */}
          <fieldset className="m-0 min-w-0 border-none p-0">
            <legend className="sr-only">Personal Information</legend>
            <h3 className="mb-4 text-2xl font-semibold" aria-hidden="true">
              Personal Information
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* Name */}
              <div className="flex flex-col gap-1">
                <label className="input validator flex w-full items-center gap-2">
                  <FaUser size={13} aria-hidden="true" />
                  <input
                    type="text"
                    required
                    placeholder="enter your name"
                    pattern="[a-zA-Z\s]*"
                    minLength={3}
                    maxLength={30}
                    value={name}
                    onChange={(e) => {
                      const onlyLetters = e.target.value.replace(/[0-9]/g, "");
                      setName(onlyLetters);
                    }}
                    aria-label="Full Name"
                    aria-describedby="name-error"
                  />
                </label>
                {name.length <= 3 ? (
                  <p
                    id="name-error"
                    className="validator-hint -mt-0.5 px-1 text-xs"
                  >
                    Must be 3 to 30 characters
                  </p>
                ) : null}
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1">
                <label className="input validator flex w-full items-center gap-2">
                  <FaPhone aria-hidden="true" />
                  <input
                    type="tel"
                    className="tabular-nums"
                    required
                    placeholder="01XXXXXXXX"
                    pattern="[0-9]*"
                    minLength={10}
                    maxLength={10}
                    title="Must be 10 digits"
                    value={phone}
                    onChange={(e) => {
                      const onlyNums = e.target.value.replace(/[^0-9]/g, "");
                      setPhone(onlyNums);
                    }}
                    aria-label="Phone Number"
                    aria-describedby="phone-error"
                  />
                </label>
                {phone.length !== 10 ? (
                  <p
                    id="phone-error"
                    className="validator-hint -mt-0.5 px-1 text-xs"
                  >
                    Must be 10 digits
                  </p>
                ) : null}
              </div>
            </div>

            {/* Email */}
            <div className="mt-2 flex flex-col gap-1">
              <label className="input validator flex w-full items-center gap-2">
                <MdEmail size={15} aria-hidden="true" />
                <input
                  type="email"
                  placeholder="mail@personal.com (optional)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email Address"
                  aria-describedby="email-hint"
                />
              </label>
              <div
                id="email-hint"
                className="validator-hint hidden px-1 text-xs"
              >
                Enter valid email address
              </div>
            </div>
          </fieldset>

          <div className="divider" role="separator"></div>

          {/* Section: Booking Details */}
          <fieldset className="m-0 grid min-w-0 grid-cols-1 items-stretch gap-8 border-none p-0 md:grid-cols-2">
            <legend className="sr-only">Booking Details</legend>
            <div className="flex flex-col gap-6">
              {/* Date */}
              <div className="h-full">
                <h3 className="text-2xl" id="date-label">
                  Date
                </h3>
                <p className="text-primary mb-2 text-xs italic" id="date-desc">
                  *Reservations available up to 7 days in advance.
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className={`btn btn-sm ${
                      date === todayStr ? "btn-primary" : "btn-secondary"
                    }`}
                    onClick={() => handleDateButtonClick("today")}
                    aria-pressed={date === todayStr}
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${
                      date === tomorrowStr ? "btn-primary" : "btn-secondary"
                    }`}
                    onClick={() => handleDateButtonClick("tomorrow")}
                    aria-pressed={date === tomorrowStr}
                  >
                    Tomorrow
                  </button>
                </div>

                <input
                  type="date"
                  className="input mt-3 w-full"
                  value={date}
                  min={todayStr}
                  max={maxDateStr}
                  required
                  onChange={(e) => handleDateChange(e.target.value)}
                  aria-labelledby="date-label"
                  aria-describedby="date-desc"
                />
              </div>

              {/* Time */}
              <div>
                <label
                  htmlFor="time-select"
                  className="font-display mb-2 block text-2xl"
                >
                  Available Hours
                </label>
                <select
                  id="time-select"
                  className="select w-full"
                  required
                  value={timeSelected}
                  onChange={(e) => setTimeSelected(e.target.value)}
                >
                  <option disabled value="">
                    Pick a time
                  </option>
                  {availableTimes.map((time) => (
                    <option key={time} value={time}>
                      {time}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              {/* Attendance */}
              <div className="h-full">
                <h3 className="text-2xl" id="attendance-label">
                  Number of Attendance
                </h3>
                <p
                  className="text-primary mb-2 text-xs italic"
                  id="attendance-desc"
                >
                  *maximum of 10
                </p>
                <div
                  className="flex items-center gap-4 p-4"
                  role="group"
                  aria-labelledby="attendance-label"
                  aria-describedby="attendance-desc"
                >
                  <button
                    type="button"
                    onClick={decrementGuests}
                    className="btn btn-secondary btn-xl lg:btn-lg"
                    aria-label="Decrease number of guests"
                  >
                    <GoDash size={20} aria-hidden="true" />
                  </button>
                  <p
                    className="flex-1 text-center text-5xl font-bold tabular-nums select-none"
                    aria-live="polite"
                    aria-label={`${guests} guests`}
                  >
                    {guests}
                  </p>
                  <button
                    type="button"
                    className="btn btn-secondary btn-xl lg:btn-lg"
                    onClick={incrementGuests}
                    aria-label="Increase number of guests"
                  >
                    <FaPlus size={20} aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Occasion */}
              <div>
                <label
                  htmlFor="occasion-select"
                  className="font-display mb-2 block text-2xl"
                >
                  Occasion
                </label>
                <div className="flex items-center gap-2">
                  <select
                    id="occasion-select"
                    defaultValue="Default"
                    className="select w-full"
                  >
                    <option>Default</option>
                    <option>Birthday</option>
                    <option>Anniversary</option>
                    <option>Engagement</option>
                    <option>Business</option>
                  </select>
                  <div
                    className="tooltip tooltip-left"
                    data-tip="We ask this so our team can make your evening extra special."
                  >
                    <button
                      type="button"
                      className="text-neutral cursor-help"
                      aria-label="More information about occasion"
                      onClick={(e) => e.preventDefault()} // prevent form submit if it acts as button
                    >
                      <IoMdInformationCircle size={24} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </fieldset>

          {/* Submit */}
          <div className="mt-8 flex flex-col justify-center gap-4">
            <div>
              {!isValid ? (
                <div
                  role="alert"
                  className="alert alert-soft alert-info text-accent-content bg-accent mx-auto flex w-1/2 justify-center border-0 text-center text-xs"
                >
                  <IoMdInformationCircle size={24} aria-hidden="true" />
                  <span>Fill in the Form Details</span>
                </div>
              ) : (
                <div
                  role="alert"
                  className="alert alert-soft alert-success mx-auto flex w-1/2 justify-center text-center text-xs"
                >
                  <IoMdInformationCircle size={24} aria-hidden="true" />
                  <span>Success</span>
                </div>
              )}
            </div>
            <button
              type="submit"
              disabled={!isValid || loading}
              className="btn btn-lg btn-primary mx-auto w-full md:w-5/6"
            >
              <span
                className={`${loading ? "loading loading-spinner loading-xs" : "hidden"}`}
              ></span>
              Confirm Reservation
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default BookingForm;
