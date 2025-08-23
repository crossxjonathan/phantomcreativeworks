import React, { useEffect } from "react";
import Aos from "aos";


const Location = () => {
  useEffect(() => {
      Aos.init({
        offset: 400,
        duration: 1000, // durasi animasi (ms)
        once: false, // animasi hanya muncul sekali
      });
    }, []);

  return (
    <div id="location">
      <div className="container-location" data-aos="fade-right">
        <div className="title-location">
          <h1>Location</h1>
        </div>
        <div className="map">
            <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.9725664903563!2d106.69498908432982!3d-6.1343883442737575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6a0298c4a60c55%3A0x7cbb192d1a5e048f!2sJl.%20Citra%202%20Ext%2C%20Pegadungan%2C%20Kec.%20Kalideres%2C%20Kota%20Jakarta%20Barat%2C%20Daerah%20Khusus%20Ibukota%20Jakarta%2011830!5e0!3m2!1sen!2sid!4v1750009326932!5m2!1sen!2sid"
            width="1000"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Location;
