import avatar1 from "../assets/avatar1.png";
import avatar2 from "../assets/avatar2.png";
import avatar3 from "../assets/avatar3.png";

const Testimonials = () => {
  return (
    <>
      <div className="mb-30">
        <h2 className="text-neutral my-6 text-center text-5xl">Testimonials</h2>
        <div className="bg-base-100 mx-8 grid grid-cols-1 place-content-center place-items-center items-stretch gap-6 lg:grid-cols-2 lg:px-50">
          <div className="card card-border bg-base-100 flex w-full flex-row items-start gap-4 p-6 shadow-sm">
            <div className="avatar h-15">
              <div className="w-15 rounded-xl">
                <img src={avatar1} alt="Sarah Jenkins" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="card-title text-2xl">Sarah Jenkins</h2>
              <div className="rating rating-xs">
                <div className="mask mask-star" aria-label="1 star"></div>
                <div className="mask mask-star" aria-label="2 star"></div>
                <div className="mask mask-star" aria-label="3 star"></div>
                <div className="mask mask-star" aria-label="4 star"></div>
                <div
                  className="mask mask-star"
                  aria-label="5 star"
                  aria-current="true"
                ></div>
              </div>
              <p>
                I came here for lunch and was blown away. You have to try the
                Greek Salad; the feta was incredibly creamy and the olives were
                perfect. It's hard to find authentic Mediterranean food this
                fresh. Highly recommended!
              </p>
            </div>
          </div>
          <div className="card card-border bg-base-100 flex w-full flex-row items-start gap-4 p-6 shadow-sm">
            <div className="avatar h-15">
              <div className="w-15 rounded-xl">
                <img src={avatar2} alt="Michael Chen" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="card-title text-2xl">Michael Chen</h2>
              <div className="rating rating-xs">
                <div className="mask mask-star" aria-label="1 star"></div>
                <div className="mask mask-star" aria-label="2 star"></div>
                <div className="mask mask-star" aria-label="3 star"></div>
                <div className="mask mask-star" aria-label="4 star"></div>
                <div
                  className="mask mask-star"
                  aria-label="5 star"
                  aria-current="true"
                ></div>
              </div>
              <p>
                The atmosphere at Little Lemon is unmatched, but the food is the
                real star. The Bruschetta is hands down the best I've ever
                had—crispy, garlicky, and topped with the ripest tomatoes. A
                perfect start to the meal.
              </p>
            </div>
          </div>
          <div className="card card-border bg-base-100 flex w-full flex-row items-start gap-4 p-6 shadow-sm lg:col-span-2 lg:w-1/2">
            <div className="avatar h-15">
              <div className="w-15 rounded-xl">
                <img src={avatar3} alt="Habiba Mohammed" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="card-title text-2xl">Habiba Mohammed</h2>
              <div className="rating rating-xs rating-half">
                <div
                  className="mask mask-star mask-half-1"
                  aria-label="0.5 star"
                />
                <div
                  className="mask mask-star mask-half-2"
                  aria-label="1 star"
                />
                <div
                  className="mask mask-star mask-half-1"
                  aria-label="1.5 star"
                />
                <div
                  className="mask mask-star mask-half-2"
                  aria-label="2 star"
                />
                <div
                  className="mask mask-star mask-half-1"
                  aria-label="2.5 star"
                />
                <div
                  className="mask mask-star mask-half-2"
                  aria-label="3 star"
                />
                <div
                  className="mask mask-star mask-half-1"
                  aria-label="3.5 star"
                />
                <div
                  className="mask mask-star mask-half-2"
                  aria-label="4 star"
                />
                <div
                  className="mask mask-star mask-half-1"
                  aria-label="4.5 star"
                  aria-current="true"
                />
                <div
                  className="mask mask-star mask-half-2"
                  aria-label="5 star"
                />
              </div>
              <p>
                I was told to try the signature Lemon Salad, and it did not
                disappoint. It's zestful, light, and refreshing. The balance of
                flavors is just right. Little Lemon has officially become my
                favorite weekend spot.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Testimonials;
