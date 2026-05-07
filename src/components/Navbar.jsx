import { useEffect, useState } from "react";
import "./css/Navbar.css";

function Navbar({ profile }) {
    const [show, setShow] = useState(false);

    useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${show && "navbar-black"}`}>
<h1 className="navbar-logo">
  LOVEFLIX ❤️‍🩹 {profile?.name}
</h1>
      <div className="nav-links">
        <span>07/10/2025</span>
      </div>
    </nav>
  );
}

export default Navbar;