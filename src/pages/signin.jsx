import React from "react";
import Banner from "../assets/authentication/office sunset.gif";
import background from "../assets/authentication/bg-tan.jpg";
import InputText from "../component/input/input";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const navigate = useNavigate();

  const handlejoinus = () => {
    navigate("/sign-up");
  };

  const handlesignin = () => {
    navigate("/dashboard/home");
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
          <img src={Banner} alt="Banner" style={{ width: "100%", borderRadius: "8px" }} />
        </div>

        <div className="authentication-signin">
          <div className="authentication-email">
            Email
            <InputText placeholder="Please type your Email" type="email" />
          </div>
          <div className="authentication-password">
            Password
            <InputText placeholder="Please type your Password" type="password" />
          </div>

          <div className="button-signin" onClick={handlesignin}>
            Sign In
          </div>

          <div className="join-us">
            <p>
              Not a member?{" "}
              <span className="join-us-button" onClick={handlejoinus}>
                Join us now
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
