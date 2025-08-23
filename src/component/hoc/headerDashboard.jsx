import React, { useState } from "react";
import logo from "../../assets/logo/phantom gif.gif";
import {
  FaHome,
  FaLayerGroup,
  FaSignOutAlt,
  FaComment,
  FaBell,
  FaUser,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const HeaderDasboard = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const navigate = useNavigate();

  const handleToggle = () => setIsOpen((prev) => !prev);

  const handleSignOut = () => {
    navigate("/");
  };

  const toggleNotificationModal = () => {
    setIsNotificationOpen((prev) => !prev);
  };

  const Home = () => {
    navigate("/dashboard/home");
  };

  const Profile = () => {
    navigate("/dashboard/profile");
  };

  const Chat = () => {
    navigate("/dashboard/chat");
  };

  return (
    <div id="mainwebsite">
      <header className="headerWrapper">
        <img src={logo} alt="Logo" className="logowebsite" />

        <div className="menu-toggle" onClick={handleToggle}>
          {isOpen ? "✕" : "☰"}
        </div>

        <nav className={`menudashboard ${isOpen ? "open" : ""}`}>
          <p onClick={Home}>
            <FaHome style={{ marginRight: "8px" }} />
            Home
          </p>
          {/* <p onClick={Chat}>
            <FaComment style={{ marginRight: "8px" }} />
            Chat
          </p>
          <p onClick={toggleNotificationModal}>
            <FaBell style={{ marginRight: "8px" }} />
            Notification
          </p> */}
          <p onClick={Profile}>
            <FaUser style={{ marginRight: "8px" }} />
            Profile
          </p>
          <span className="signout">
            <p onClick={handleSignOut}>
              <FaSignOutAlt style={{ marginRight: "8px" }} />
              Sign out
            </p>
          </span>
        </nav>
      </header>

      {isNotificationOpen && (
        <div className="notif-dropdown" onClick={(e) => e.stopPropagation()}>
          <div className="notif-header">
            <h3>Notifications</h3>
            <span className="close-icon" onClick={toggleNotificationModal}>
              ✕
            </span>
          </div>
          <ul className="notif-list">
            <li>🔔 You have a new message</li>
            <li>📢 System update scheduled for tonight</li>
            <li>✅ Profile updated successfully</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default HeaderDasboard;
