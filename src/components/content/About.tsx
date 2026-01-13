import owners from "../../assets/mario-adrian-a.png";

import { MdLocalFlorist } from "react-icons/md";
import { GiCoolSpices } from "react-icons/gi";

const PHILOSOPHY_ITEMS = [
  {
    id: "item1",
    title: "Locally Sourced",
    description:
      "We work with local farmers to ensure our vegetables are crisp and our meats are responsibly raised.",
    Icon: MdLocalFlorist,
    styles: {
      cardBg: "bg-primary",
      iconBg: "bg-primary-content",
      iconShadow: "shadow-primary-content/50",
      iconColor: "text-primary",
      textColor: "text-primary-content",
    },
  },
  {
    id: "item2",
    title: "Authentic Spices",
    description:
      "Our herbs and spices are imported directly from the Mediterranean coast to guarantee that genuine taste.",
    Icon: GiCoolSpices,
    styles: {
      cardBg: "bg-accent",
      iconBg: "bg-accent-content",
      iconShadow: "shadow-accent-content",
      iconColor: "text-accent",
      textColor: "text-accent-content",
    },
  },
  {
    id: "item3",
    title: "Made from Scratch",
    description:
      "From our signature hummus to our daily baked bread, everything is prepared fresh in our kitchen every morning.",
    Icon: GiCoolSpices,
    styles: {
      cardBg: "bg-secondary",
      iconBg: "bg-secondary-content",
      iconShadow: "shadow-secondary-content",
      iconColor: "text-secondary",
      textColor: "text-secondary-content",
    },
  },
];

const About = () => {
  return (
    <>
      <section id="about" className="hero bg-base-100 min-h-screen">
        <div className="hero-content flex-col gap-6">
          <div className="bg-primary inset-shadow-2xl flex flex-col rounded-2xl p-8 lg:flex-row-reverse">
            <img
              src={owners}
              className="shadow-base-primary w-full rounded-lg shadow-xl lg:w-1/2"
              alt="Mario and Adrian Owners of Little Lemon"
            />
            <div>
              <h2 className="text-primary-content mt-10 mb-4 text-center text-5xl">
                Our Story
              </h2>
              <p className="font-body text-primary-content text-xl lg:px-10">
                Little Lemon was born from a simple passion: to share the
                authentic flavors of the Mediterranean with our local community.
                Founded by two brothers, <em>Mario and Adrian</em>, our
                restaurant brings together recipes passed down through
                generations and a modern approach to cooking.
                <br />
                <br />
                Mario draws from his experience as a chef in Italy, bringing
                robust flavors and rustic techniques, while Adrian focuses on
                expanding our menu with contemporary twists. Together, we
                believe that food is more than just sustenance—it is a way to
                celebrate life, family, and friendship. Every dish we serve is a
                tribute to our heritage, crafted with love and the freshest
                ingredients.
              </p>
            </div>
          </div>

          <div className="mt-40 mb-60">
            <h2 className="my-10 text-center text-5xl">Our Philosophy</h2>
            <div className="carousel w-96 md:w-full md:flex-row md:justify-center md:gap-4 md:overflow-visible">
              {PHILOSOPHY_ITEMS.map((item) => (
                <PhilosophyCard key={item.id} data={item} />
              ))}
            </div>
            <div className="flex w-full justify-center gap-2 py-2 md:hidden">
              {PHILOSOPHY_ITEMS.map((item, index) => (
                <a key={item.id} href={`#${item.id}`} className="btn btn-xs">
                  {index + 1}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;

interface PhilosophyCardProps {
  data: {
    id: string;
    title: string;
    description: string;
    Icon: React.ElementType;
    styles: {
      cardBg: string;
      iconBg: string;
      iconShadow: string;
      iconColor: string;
      textColor: string;
    };
  };
}

const PhilosophyCard = ({ data }: PhilosophyCardProps) => {
  const { title, description, Icon, styles, id } = data;
  return (
    <article id={id} className="carousel-item w-full md:w-auto md:flex-1">
      <div
        className={`card card-border ${styles.cardBg} flex flex-row items-start border-none p-4 shadow-lg hover:shadow-2xl`}
      >
        <div
          className={`${styles.iconBg} ${styles.iconShadow} w-fit rounded-lg p-3 shadow-md`}
        >
          <Icon size={25} className={styles.iconColor} />
        </div>
        <div className="card-body px-6 py-0">
          <h3 className={`card-title ${styles.textColor} -mb-2 text-2xl`}>
            {title}
          </h3>
          <p className={`${styles.textColor} font-body`}>{description}</p>
        </div>
      </div>
    </article>
  );
};
