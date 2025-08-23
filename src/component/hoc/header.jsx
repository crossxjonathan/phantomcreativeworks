import React, { useState } from "react";
import logo from "../../assets/logo/phantom gif.gif";
import {
  FaBars,
  FaTimes,
  FaHome,
  FaBullseye,
  FaBriefcase,
  FaLayerGroup,
  FaSignInAlt,
} from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => setIsOpen((prev) => !prev);
  // const handleClose = () => setIsOpen(false);

  // const navigate = useNavigate();

  // const handleSignIn = () => {
  //   navigate('/sign-in')
  // }

  const handleScrollTo = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false); // Tutup menu setelah klik (untuk mobile)
  };

  return (
    <div id="mainwebsite">
      <header className="headerWrapper">
        <img src={logo} alt="Logo" className="logowebsite" />

        <div className="menu-toggle" onClick={handleToggle}>
          {isOpen ? "✕" : "☰"}
        </div>

        <nav className={`menuheader ${isOpen ? "open" : ""}`}>
          <p onClick={() => handleScrollTo("carousel")}>
            <FaHome style={{ marginRight: "8px" }} />
            Home
          </p>
          <p onClick={() => handleScrollTo("aboutus")}>
            <FaBullseye style={{ marginRight: "8px" }} />
            About Us
          </p>
          <p onClick={() => handleScrollTo("location")}>
            <FaLayerGroup style={{ marginRight: "8px" }} />
            Location
          </p>
          <p onClick={() => handleScrollTo("ourclient")}>
            <FaBriefcase style={{ marginRight: "8px" }} />
            Our Client
          </p>
          <p onClick={() => handleScrollTo("templatelist")}>
            <FaLayerGroup style={{ marginRight: "8px" }} />
            Template
          </p>
          {/* <p onClick={() => handleSignIn()}>
            <FaSignInAlt style={{ marginRight: "8px" }} />
            Sign In
          </p> */}
        </nav>
      </header>
    </div>
  );
};

export default Header;
