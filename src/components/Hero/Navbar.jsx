import "./Hero.css";
const Navbar = () => {
  return (
    <div className="navbar">
      <div className="logo">
        <h1>Horizon Courts</h1>
      </div>
      <div className="navs">
        <a href="#">About Us</a>
        <a href="#">Services</a>
        <a href="#">Coaches</a>
        <a href="#">Events</a>
        <a href="#">Contacts</a>
      </div>
      <button>
        Book Now<i className="ri-arrow-right-up-long-line"></i>
      </button>
    </div>
  );
};

export default Navbar;
