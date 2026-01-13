import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import About from "../components/content/About";
import Footer from "../components/layout/Footer";
import Hero from "../components/content/Hero";
import Specials from "../components/content/Specials";
import Testimonials from "../components/content/Testimonials";

const Home = () => {
  const { hash, pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        // Clear the hash without scrolling to top
        navigate(pathname, { replace: true, preventScrollReset: true });
      }
    }
  }, [hash, pathname, navigate]);

  return (
    <>
      <Hero />
      <Specials />
      <Testimonials />
      <About />
      <Footer />
    </>
  );
};

export default Home;
