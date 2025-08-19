import React, { useEffect } from "react";
import bgaboutus from "../../assets/about us/aboutus.png";
import Aos from "aos";
import { useNavigate } from "react-router-dom";

const AboutUs = () => {
  const navigate = useNavigate();

  const handlepage = () => {
    navigate('/aboutus')
  }

  useEffect(() => {
    Aos.init({
      offset: 400,
      duration: 1000, // durasi animasi (ms)
      once: false, // animasi hanya muncul sekali
    });
  }, []);

  return (
    <div id="aboutus">
      <div onClick={handlepage} className="container-aboutus" data-aos="fade-left">
        <div className="title-aboutus">
          <h1>About Us</h1>
        </div>
        <div
          className="aboutus-background"
          style={{ backgroundImage: `url(${bgaboutus})` }}
        >
          <div className="aboutus-overlay">
            <p>
              Lorem ipsum dolor, sit amet consectetur adipisicing elit.
              Perferendis odit ab tenetur, amet voluptas, exercitationem, labore
              nulla id ipsum delectus optio minus omnis. Adipisci, impedit.
              Numquam voluptas et sit fugit! Lorem ipsum dolor, sit amet consectetur adipisicing elit.
              Perferendis odit ab tenetur, amet voluptas, exercitationem, labore
              nulla id ipsum delectus optio minus omnis. Adipisci, impedit.
              Numquam voluptas et sit fugit! Lorem ipsum dolor, sit amet consectetur adipisicing elit.
              Perferendis odit ab tenetur, amet voluptas, exercitationem, labore
              nulla id ipsum delectus optio minus omnis. Adipisci, impedit.
              Numquam voluptas et sit fugit! 
            </p>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
