import React, { useEffect } from "react";
import logoclient from "../../assets/client/Letter-M-Logo-Design-Template-PNG-Transparent.png";
import Aos from "aos";


const Ourclient = () => {
  useEffect(() => {
      Aos.init({
        offset: 400,
        duration: 1000, // durasi animasi (ms)
        once: false, // animasi hanya muncul sekali
      });
    }, []);

  return (
    <div id="ourclient">
      <div className="container-ourclient" data-aos="fade-left">
        <div className="title-ourclient">
          <h1>Our Client</h1>
        </div>
        <div className="clientlogo-container">
          <div className="client-logo">
            <img src={logoclient} alt="" />
            <img src={logoclient} alt="" />
            <img src={logoclient} alt="" />
            <img src={logoclient} alt="" />
            <img src={logoclient} alt="" />
            <img src={logoclient} alt="" />
            <img src={logoclient} alt="" />
            <img src={logoclient} alt="" />
            <img src={logoclient} alt="" />
            <img src={logoclient} alt="" />
            <img src={logoclient} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ourclient;
