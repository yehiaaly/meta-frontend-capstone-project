import img from "../assets/confirmed-booking.png";
import { useLocation, Navigate } from "react-router-dom";

const ConfirmedBooking = () => {
  const location = useLocation();

  if (!location.state?.confirmed) {
    return <Navigate to="/booking" replace />;
  }

  const { date, time, guests } = location.state;

  return (
    <>
      <div className="bg-primary outline-primary flex min-h-screen items-center justify-center py-10 outline-4">
        <div className="card bg-base-200 w-96 shadow-md">
          <div className="card-body">
            <h2 className="card-title text-2xl">Table Reserved! ✅</h2>
            <p className="font-body">
              We've saved a spot for you! Your table for{" "}
              <em className="font-bold">{guests} guests</em> is confirmed for{" "}
              <em className="font-bold">
                {date}, at {time}
              </em>
              .
            </p>
            <button className="btn btn-primary btn-sm mt-4">
              Check the Menu
            </button>
          </div>
          <figure>
            <img
              src={img}
              alt="A photo of a cozy table setting with candlelight or the restaurant's front facade."
            />
          </figure>
        </div>
      </div>
    </>
  );
};

export default ConfirmedBooking;
