import { useState } from "react";
import { FaUser } from "react-icons/fa";
import { GoDash } from "react-icons/go";
import { FaPlus } from "react-icons/fa6";
import { IoMdInformationCircle } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";

const BookingForm = () => {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState(1);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [timeSelected, settimeSelected] = useState("");

  const resTimes = Array.from({ length: 15 }, (_, i) => {
    const hour = i + 9;
    return `${hour.toString().padStart(2, "0")}:00`;
  });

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
    maxDate.setDate(maxDate.getDate() + 7); // Adds 7 days to today
    return maxDate.toISOString().split("T")[0];
  };

  const maxDateStr = getMaxDate();

  const todayStr = getTodayDate();
  const tomorrowStr = getTomorrowDate();

  const handleDateButtonClick = (val: string) => {
    if (val === "today") setDate(todayStr);
    if (val === "tomorrow") setDate(tomorrowStr);
  };

  const handlePlusGuests = () => {
    setGuests((prev) => Math.min(prev + 1, 10));
  };

  const handleMinusGuests = () => {
    setGuests((prev) => Math.max(prev - 1, 1));
  };

  return (
    <>
      <form className="card bg-base-200 p-6">
        <h2 className="card-title text-4xl">Enter Your Details</h2>
        <div className="card-body">
          {/* Name + Email + Phone */}
          <div>
            <h4 className="mb-2 text-2xl">Perosnal Information</h4>
            {/* Name */}
            <label className="input validator">
              <FaUser size={13} />
              <input
                type="text"
                required
                placeholder="enter your name"
                pattern="[A-Za-z]*"
                minLength={3}
                maxLength={30}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <p className="validator-hint mb-2 px-6">
              Must be 3 to 30 characters
            </p>
            {/* Phone */}
            <label className="input validator">
              <FaPhone />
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
              />
            </label>
            <p className="validator-hint mb-2 px-6">Must be 10 digits</p>
            {/* Email */}
            <label className="input validator">
              <MdEmail size={15} />
              <input
                type="email"
                placeholder="mail@personal.com (optional)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <div className="validator-hint mb-2 hidden px-6">
              Enter valid email address
            </div>
          </div>

          {/* Date */}
          <div className="mt-4 flex flex-col gap-2">
            <h4 className="-mb-4 text-2xl">Date</h4>
            <p className="text-xs">
              <i>Reservations available up to 7 days in advance.</i>
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                className={`btn btn-sm ${date === todayStr ? "btn-primary" : "btn-secondary"}`}
                onClick={() => handleDateButtonClick("today")}
              >
                Today
              </button>
              <button
                type="button"
                className={`btn btn-sm ${date === tomorrowStr ? "btn-primary" : "btn-secondary"}`}
                onClick={() => handleDateButtonClick("tomorrow")}
              >
                Tomorrow
              </button>
            </div>

            <input
              type="date"
              className="input"
              value={date}
              min={todayStr}
              max={maxDateStr}
              required
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* Time */}
          <div className="mt-4 flex flex-col gap-2">
            <h4 className="text-2xl">Time</h4>
            <div className="flex gap-2">
              <select
                defaultValue="Pick a date"
                className="select"
                required
                value={timeSelected}
                onChange={(e) => settimeSelected(e.target.value)}
              >
                <option disabled={true} value="">
                  Pick a date
                </option>
                {resTimes.map((time) => (
                  <option key={time}>{time}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Attendance */}
          <div className="mt-4 flex flex-col gap-2">
            <div>
              <h4 className="-mb-2 text-2xl">Number of Attendance</h4>
              <p className="text-xs">
                <i>maximum of 10</i>
              </p>
            </div>
            <div className="flex items-center">
              <button
                type="button"
                onClick={handleMinusGuests}
                className="btn btn-secondary btn-xl"
              >
                <GoDash size={20} />
              </button>
              <p className="flex-1 text-center text-5xl select-none">
                {guests}
              </p>
              <button
                type="button"
                className="btn btn-secondary btn-xl"
                onClick={handlePlusGuests}
              >
                <FaPlus size={20} />
              </button>
            </div>
          </div>

          {/* Occasion */}
          <div className="mt-4">
            <h4 className="text-2xl">Occasion</h4>

            <div className="flex items-center gap-2">
              <select defaultValue="Deafult" className="select">
                <option>Deafult</option>
                <option>Birthday</option>
                <option>Anniversary</option>
                <option>Engagement</option>
                <option>Business</option>
              </select>
              <div
                className="tooltip tooltip-left"
                data-tip="We ask this so our team can make your evening extra special."
              >
                <IoMdInformationCircle
                  size={20}
                  className="hover:cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="card-actions">
          <button type="submit" className="btn btn-primary btn-wide mx-auto">
            Confirm
          </button>
        </div>
      </form>
    </>
  );
};

export default BookingForm;
