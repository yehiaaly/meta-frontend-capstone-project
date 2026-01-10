import heroImage from "../assets/restauranfood.jpg";

const Header = () => {
  return (
    <div
      className="hero min-h-screen"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      <div className="hero-overlay bg-primary/50"></div>
      <div className="hero-content text-neutral-content text-center">
        <div className="max-w-md">
          <h1 className="text-secondary text-5xl font-bold lg:text-8xl">
            Little Lemon
          </h1>
          <h2 className="font-display text-secondary text-3xl lg:text-6xl">
            Chicago
          </h2>
          <p className="my-5 lg:text-lg">
            We are a family-owned Mediterranean restaurant, focused on
            traditional recipes served with a modern twist. From our
            sun-drenched terrace to your table, experience the zest of life in
            every bite.
          </p>
          <button className="btn btn-secondary lg:mt-4 lg:scale-125">
            Reserve a Table
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
