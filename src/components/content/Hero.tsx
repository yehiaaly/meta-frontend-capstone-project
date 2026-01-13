import heroImage from "../../assets/restaurant-food.png";
import { useNavigate } from "react-router-dom";
import { GiHotMeal } from "react-icons/gi";

const HERO_CONTENT = {
  title: "Little Lemon",
  subtitle: "Chicago",
  description:
    "We are a family-owned Mediterranean restaurant, focused on traditional recipes served with a modern twist. From our sun-drenched terrace to your table, experience the zest of life in every bite.",
  cta: "Reserve a Table",
};

const Hero = () => {
  const navigate = useNavigate();

  const handleReserveClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    navigate("/booking");
  };

  return (
    <div
      className="hero min-h-screen"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      <div className="hero-overlay bg-primary/50"></div>
      <div className="hero-content text-neutral-content text-center">
        <div className="max-w-xl">
          <h1 className="text-secondary text-6xl font-bold lg:text-9xl">
            {HERO_CONTENT.title}
          </h1>
          <h2 className="font-display text-secondary text-3xl lg:text-6xl">
            {HERO_CONTENT.subtitle}
          </h2>
          <p className="my-5 lg:text-lg">{HERO_CONTENT.description}</p>
          <button
            className="btn btn-secondary lg:mt-4 lg:scale-125"
            onClick={handleReserveClick}
          >
            {HERO_CONTENT.cta} <GiHotMeal />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
