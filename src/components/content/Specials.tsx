import greekSaladImg from "../../assets/greek-salad.png";
import bruchettaImg from "../../assets/bruschetta.png";
import lemonDesertImg from "../../assets/lemon-dessert.png";
import { MdDeliveryDining } from "react-icons/md";
import { RiExpandRightLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";

const SPECIALS_DATA = [
  {
    image: greekSaladImg,
    title: "Greek Salad",
    description:
      "The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.",
  },
  {
    image: bruchettaImg,
    title: "Bruschetta",
    description:
      "Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.",
  },
  {
    image: lemonDesertImg,
    title: "Lemon Dessert",
    description:
      "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
  },
];

const Specials = () => {
  const navigate = useNavigate();

  const handleMenuNavigate = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate("/menu");
  };

  return (
    <section
      className="bg-base-100 flex flex-col gap-8 p-6 lg:px-50 lg:py-30"
      aria-label="Specials"
    >
      <div className="flex">
        <h2 className="text-neutral flex-1 text-5xl">Our Specials</h2>

        <button
          className="btn btn-secondary lg:btn-wide"
          onClick={handleMenuNavigate}
        >
          Full Menu <RiExpandRightLine />
        </button>
      </div>
      <div className="grid grid-cols-1 place-items-center gap-6 lg:grid-cols-3 lg:items-stretch">
        {SPECIALS_DATA.map((special) => (
          <article key={special.title} className="flex h-full flex-col">
            <SpecialCard data={special} onOrder={handleMenuNavigate} />
          </article>
        ))}
      </div>
    </section>
  );
};

export default Specials;

interface SpecialCardProps {
  data: {
    image: string;
    title: string;
    description: string;
  };
  onOrder: (e: React.MouseEvent) => void;
}

const SpecialCard = ({ data, onOrder }: SpecialCardProps) => {
  return (
    <div className="card bg-base-100 flex h-full w-80 flex-col items-stretch shadow-sm transition-shadow hover:shadow-md">
      <figure>
        <img
          src={data.image}
          alt={data.title}
          className="h-48 w-full object-cover"
        />
      </figure>
      <div className="card-body flex-1">
        <h2 className="card-title text-2xl">{data.title}</h2>
        <p>{data.description}</p>
        <div className="card-actions mt-auto justify-end pt-4">
          <button className="btn btn-ghost" onClick={onOrder}>
            Order for Delivery <MdDeliveryDining size={25} />
          </button>
        </div>
      </div>
    </div>
  );
};
