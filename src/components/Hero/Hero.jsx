import Navbar from "./Navbar";
import Center from "./HeroCenter";
import "./Hero.css";
const Hero = () => {
  return (
    <div>
      <Navbar />
      <div className="hero">
        <Center />
      </div>
    </div>
  );
};

export default Hero;
