import React, { useState } from "react";
import Banner from "../assets/authentication/WELCOME TO OUR OFFICE.gif";
import background from "../assets/authentication/bg-tan.jpg";
import InputText from "../component/input/input";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [isChecked, setIsChecked] = useState(false);
  const navigate = useNavigate();

  const handleCheckboxChange = (event) => {
    setIsChecked(event.target.checked);
  };

  const handlejoinus = () => {
    navigate("/sign-in");
  };

  const handlesignup = () => {
    if (!isChecked) {
      alert("You must agree to the Terms and Conditions before signing up.");
      return;
    }
    navigate("/sign-in");
  };

  return (
    <div
      id="authentication"
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div className="authentication-container">
        <div className="authentication-banner">
          <img
            src={Banner}
            alt="Banner"
            style={{ width: "100%", borderRadius: "8px" }}
          />
        </div>
        <div className="authentication-signin">
          <div className="authentication-email">
            Email
            <InputText placeholder="Please type your Email" type="email" />
          </div>
          <div className="authentication-email">
            Re-type Email
            <InputText placeholder="Please re-type your Email" type="email" />
          </div>
          <div className="authentication-password">
            Password
            <InputText
              placeholder="Please type your Password"
              type="password"
            />
          </div>
          <div className="authentication-password">
            Re-type Password
            <InputText
              placeholder="Please re-type your Password"
              type="password"
            />
          </div>
          <div className="authentication-phone">
            Phone Number
            <InputText
              placeholder="Please type your Phone number"
              type="number"
            />
          </div>
          <div className="checkbox">
            <label>
              <input
                type="checkbox"
                checked={isChecked}
                onChange={handleCheckboxChange}
              />
              &nbsp;I agree to the{" "}
              <span className="termcondition">Terms and Conditions</span>.
            </label>
          </div>
          <div className="button-signin" onClick={handlesignup}>
            Sign Up
          </div>
          <div className="join-us">
            <p>
              Already have an account?{" "}
              <span className="join-us-button" onClick={handlejoinus}>
                Sign in now
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
