import restaurantImage from "../assets/restaurant.jpg";

const MenuPage = () => {
  return (
    <div
      className="hero min-h-screen"
      style={{
        backgroundImage: `url(${restaurantImage})`,
      }}
    >
      <div className="hero-overlay bg-black/80"></div>
      <div className="hero-content text-center">
        <div className="card bg-base-100 w-96 shadow-xl">
          <figure>
            <img
              src={restaurantImage}
              alt="Restaurant Interior"
              className="h-48 w-full object-cover"
            />
          </figure>
          <div className="card-body text-left">
            <h2 className="card-title text-2xl">Opening Soon!</h2>
            <p>
              Our doors are opening soon! We're putting the finishing touches on
              our Mediterranean kitchen. Stay tuned for our grand opening date.
            </p>
            <div className="card-actions justify-end">
              <button
                className="btn btn-primary"
                onClick={() => window.history.back()}
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
