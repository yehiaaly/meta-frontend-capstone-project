import owners1 from "../assets/Mario and Adrian A.jpg";

import { MdLocalFlorist } from "react-icons/md";
import { GiCoolSpices } from "react-icons/gi";

const About = () => {
  return (
    <>
      <div className="hero bg-base-100 min-h-screen">
        <div className="hero-content flex-col gap-6">
          <div className="bg-primary inset-shadow-2xl flex flex-col rounded-2xl p-8 lg:flex-row-reverse">
            <img
              src={owners1}
              className="shadow-base-primary w-full rounded-lg shadow-xl lg:w-1/2"
              alt="Mario and Adrian 1"
            />
            <div>
              <h1 className="text-primary-content mt-10 mb-4 text-center text-5xl">
                Our Story
              </h1>
              <p className="font-body text-primary-content lg:px-10">
                Little Lemon was born from a simple passion: to share the
                authentic flavors of the Mediterranean with our local community.
                Founded by two brothers, <em>Mario and Adrian</em>, our
                restaurant brings together recipes passed down through
                generations and a modern approach to cooking. We believe that
                food is more than just sustenance—it is a way to celebrate life,
                family, and friendship.
              </p>
            </div>
          </div>

          <div className="mt-40 mb-60">
            <h1 className="my-10 text-center text-5xl">Our Philosophy</h1>
            <div className="carousel w-96 md:w-full md:flex-row md:justify-center md:gap-4 md:overflow-visible">
              <div
                id="item1"
                className="carousel-item w-full md:w-auto md:flex-1"
              >
                <div className="card card-border bg-primary flex flex-row items-start border-none p-4 shadow-lg hover:shadow-2xl">
                  <div className="bg-primary-content shadow-primary-content/50 w-fit rounded-lg p-3 shadow-md">
                    <MdLocalFlorist size={25} className="text-primary" />
                  </div>
                  <div className="card-body px-6 py-0">
                    <h2 className="card-title text-primary-content -mb-2 text-2xl">
                      Locally Sourced
                    </h2>
                    <p className="text-primary-content font-body">
                      We work with local farmers to ensure our vegetables are
                      crisp and our meats are responsibly raised.
                    </p>
                  </div>
                </div>
              </div>
              <div
                id="item2"
                className="carousel-item w-full md:w-auto md:flex-1"
              >
                <div className="card card-border bg-accent flex flex-row items-start border-none p-4 shadow-lg hover:shadow-2xl">
                  <div className="bg-accent-content shadow-accent-content w-fit rounded-lg p-3 shadow-md">
                    <GiCoolSpices size={25} className="text-accent" />
                  </div>
                  <div className="card-body px-6 py-0">
                    <h2 className="card-title text-accent-content -mb-2 text-2xl">
                      Authentic Spices
                    </h2>
                    <p className="text-accent-content font-body">
                      Our herbs and spices are imported directly from the
                      Mediterranean coast to guarantee that genuine taste.
                    </p>
                  </div>
                </div>
              </div>
              <div
                id="item3"
                className="carousel-item w-full md:w-auto md:flex-1"
              >
                <div className="card card-border bg-secondary flex flex-row items-start border-none p-4 shadow-lg hover:shadow-2xl">
                  <div className="bg-secondary-content shadow-accent-content w-fit rounded-lg p-3 shadow-md">
                    <GiCoolSpices size={25} className="text-secondary" />
                  </div>
                  <div className="card-body px-6 py-0">
                    <h2 className="card-title text-secondary-content -mb-2 text-2xl">
                      Made from Scratch
                    </h2>
                    <p className="text-secondary-content font-body">
                      From our signature hummus to our daily baked bread,
                      everything is prepared fresh in our kitchen every morning.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex w-full justify-center gap-2 py-2 md:hidden">
              <a href="#item1" className="btn btn-xs">
                1
              </a>
              <a href="#item2" className="btn btn-xs">
                2
              </a>
              <a href="#item3" className="btn btn-xs">
                3
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
