import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa"; // icon panah kiri

const AboutUsPage = () => {
  const navigate = useNavigate();

  const handleBackHome = () => {
    navigate("/");
  };

  useEffect(() => {
      // Scroll ke atas saat komponen pertama kali dimount
      window.scrollTo({ top: 0, behavior: "smooth" });
  
    }, []);

  return (
    <div id="aboutuspage">
      <div className="aboutus-container">
        {/* Tombol Back */}
        <div className="aboutus-title">
          <h1>About Us</h1>
        </div>
        <div>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur
            necessitatibus sint fuga nam iure maxime, atque adipisci porro.
            Natus deserunt quae, temporibus saepe sapiente quis autem impedit ad
            rerum illo. Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Pariatur necessitatibus sint fuga nam iure maxime, atque adipisci
            porro. Natus deserunt quae, temporibus saepe sapiente quis autem
            impedit ad rerum illo. Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Pariatur necessitatibus sint fuga nam iure maxime,
            atque adipisci porro. Natus deserunt quae, temporibus saepe sapiente
            quis autem impedit ad rerum illo. Lorem ipsum dolor sit amet
            consectetur adipisicing elit. Pariatur necessitatibus sint fuga nam
            iure maxime, atque adipisci porro. Natus deserunt quae, temporibus
            saepe sapiente quis autem impedit ad rerum illo. Lorem ipsum dolor
            sit amet consectetur adipisicing elit. Pariatur necessitatibus sint
            fuga nam iure maxime, atque adipisci porro. Natus deserunt quae,
            temporibus saepe sapiente quis autem impedit ad rerum illo.
          </p>
        </div>
        <button className="back-button" onClick={handleBackHome}>
          <FaArrowLeft /> Back to Home
        </button>
      </div>
    </div>
  );
};

export default AboutUsPage;
