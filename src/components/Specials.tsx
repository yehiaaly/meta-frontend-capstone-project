import greekSaladImg from "../assets/greek salad.jpg";
import bruchettaImg from "../assets/bruchetta.svg";
import lemonDesertImg from "../assets/lemon dessert.jpg";
import { MdDeliveryDining } from "react-icons/md";
import { RiExpandRightLine } from "react-icons/ri";

const Specials = () => {
  return (
    <>
      <div className="bg-base-100 flex flex-col gap-8 p-6 lg:px-50 lg:py-30">
        <div className="flex">
          <h2 className="text-neutral flex-1 text-5xl">Our Specials</h2>

          <button className="btn btn-secondary lg:btn-wide">
            Full Menu <RiExpandRightLine />
          </button>
        </div>
        <div className="flex flex-col items-center justify-center gap-6 lg:flex-row lg:items-stretch">
          <div className="card bg-base-100 w-80 shadow-sm">
            <figure>
              <img
                src={greekSaladImg}
                alt="Greek Salad Meal"
                className="h-48 w-full object-cover"
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title text-2xl">Greek Salad</h2>
              <p>
                The famous greek salad of crispy lettuce, peppers, olives and
                our Chicago style feta cheese, garnished with crunchy garlic and
                rosemary croutons.
              </p>
              <div className="card-actions justify-end">
                <button className="btn btn-ghost">
                  Order for Delivery <MdDeliveryDining size={25} />
                </button>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 w-80 shadow-sm">
            <figure>
              <img
                src={bruchettaImg}
                alt="Bruschetta"
                className="h-48 w-full object-cover"
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title text-2xl">Bruchetta</h2>
              <p>
                Our Bruschetta is made from grilled bread that has been smeared
                with garlic and seasoned with salt and olive oil.
              </p>
              <div className="card-actions justify-end">
                <button className="btn btn-ghost">
                  Order for Delivery <MdDeliveryDining size={25} />
                </button>
              </div>
            </div>
          </div>
          <div className="card bg-base-100 w-80 shadow-sm">
            <figure>
              <img
                src={lemonDesertImg}
                alt="Lemon Dessert"
                className="h-48 w-full object-cover"
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title text-2xl">Lemon Desert</h2>
              <p>
                This comes straight from grandma’s recipe book, every last
                ingredient has been sourced and is as authentic as can be
                imagined.
              </p>
              <div className="card-actions justify-end">
                <button className="btn btn-ghost">
                  Order for Delivery <MdDeliveryDining size={25} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Specials;
