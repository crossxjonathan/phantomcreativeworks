import React from "react";
import logo from "../../assets/logo/phantom2.png";

const Footer = () => {
  return (
    <div id="mainwebsite">
      <header class="footerWrapper">
        <img src={logo} alt="" />
        <div className="footer-container">
          <div className="footer-right">
            <h3>Contact Number :</h3>
            <p>Phone Number : +62 851 7118 3952</p>
            <p>Whatsapp : +62 851 7118 3952</p>
          </div>
          <div className="footer-left">
            <h3>Social Media :</h3>
            <p>Instagram : @phantomcreativeworks</p>
            <p>Facebook : Phantom creative works</p>
            <p>Linked In : linkedin.com/phantomcreativeworks</p>
          </div>
        </div>
        <div className="copyright">
          <p>© 2025 Phantom Creative Works</p>
        </div>
      </header>
    </div>
  );
};

export default Footer;
