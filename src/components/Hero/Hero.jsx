import Navbar from "./Navbar";
import Center from "./HeroCenter";
import "./Hero.css";
const Hero = () => {
  return (
    <>
      <Navbar />
      <div className="hero">
        <Center />
      </div>
    </>
  );
};

export default Hero;
