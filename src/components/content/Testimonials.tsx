import avatar1 from "../../assets/avatar1.png";
import avatar2 from "../../assets/avatar2.png";
import avatar3 from "../../assets/avatar3.png";
import React from "react";

const TESTIMONIALS_DATA = [
  {
    image: avatar1,
    name: "Sarah Jenkins",
    rating: 5,
    review:
      "I came here for lunch and was blown away. You have to try the Greek Salad; the feta was incredibly creamy and the olives were perfect. It's hard to find authentic Mediterranean food this fresh. Highly recommended!",
  },
  {
    image: avatar2,
    name: "Michael Chen",
    rating: 5,
    review:
      "The atmosphere at Little Lemon is unmatched, but the food is the real star. The Bruschetta is hands down the best I've ever had—crispy, garlicky, and topped with the ripest tomatoes. A perfect start to the meal.",
  },
  {
    image: avatar3,
    name: "Habiba Mohammed",
    rating: 4.5,
    review:
      "I was told to try the signature Lemon Salad, and it did not disappoint. It's zestful, light, and refreshing. The balance of flavors is just right. Little Lemon has officially become my favorite weekend spot.",
    className: "lg:col-span-2 lg:w-1/2",
  },
];

const Testimonials = () => {
  return (
    <>
      <section className="mb-30" aria-label="Testimonials">
        <h2 className="text-neutral my-6 text-center text-5xl">Testimonials</h2>
        <div className="bg-base-100 mx-8 grid grid-cols-1 place-content-center place-items-center items-stretch gap-6 lg:grid-cols-2 lg:px-50">
          {TESTIMONIALS_DATA.map((testimonial) => (
            <TestimonialCard
              key={testimonial.name}
              data={testimonial}
              className={testimonial.className}
            />
          ))}
        </div>
      </section>
    </>
  );
};

export default Testimonials;

interface TestimonialCardProps {
  data: {
    image: string;
    name: string;
    rating: number;
    review: string;
  };
  className?: string;
}

const TestimonialCard = ({ data, className = "" }: TestimonialCardProps) => {
  return (
    <div
      className={`card card-border bg-base-100 flex w-full flex-row items-start gap-4 p-6 shadow-sm ${className}`}
    >
      <div className="avatar h-15">
        <div className="w-15 rounded-xl">
          <img src={data.image} alt={data.name} />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="card-title text-2xl">{data.name}</h2>
        <StarRating rating={data.rating} />
        <p>{data.review}</p>
      </div>
    </div>
  );
};

const StarRating = ({ rating }: { rating: number }) => {
  if (rating % 1 !== 0) {
    return (
      <div className="rating rating-xs rating-half">
        {[...Array(5)].map((_, i) => (
          <React.Fragment key={i}>
            <div
              className="mask mask-star mask-half-1"
              aria-label={`${i + 0.5} star`}
              aria-current={rating === i + 0.5 ? "true" : undefined}
            />
            <div
              className="mask mask-star mask-half-2"
              aria-label={`${i + 1} star`}
              aria-current={rating === i + 1 ? "true" : undefined}
            />
          </React.Fragment>
        ))}
      </div>
    );
  }

  // Standard integer rating
  return (
    <div className="rating rating-xs">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="mask mask-star"
          aria-label={`${i + 1} star`}
          aria-current={rating === i + 1 ? "true" : undefined}
        ></div>
      ))}
    </div>
  );
};
