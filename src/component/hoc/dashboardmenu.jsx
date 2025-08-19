import React from "react";
import { FaHome, FaUser, FaShoppingCart, FaBookmark } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const DashboardMenu = () => {
  const navigate = useNavigate();

  const Home = () => {
    navigate("/dashboard/home");
  };

  const Profile = () => {
    navigate("/dashboard/profile");
  };

  const Cart = () => {
    navigate("/dashboard/cart");
  };

  const Order = () => {
    navigate("/dashboard/order");
  };

  const Bookmark = () => {
    navigate("/dashboard/bookmark");
  };
  return (
    <div id="dashboard">
      <div className="dashboard-navigation">
        <h1>Dashboard</h1>
        <hr />
        <h3 onClick={Home}>
          <FaHome style={{ marginRight: "10px" }} /> Home
        </h3>
        <h3 onClick={Profile}>
          <FaUser style={{ marginRight: "10px" }} /> Profile
        </h3>
        <h3 onClick={Cart}>
          <FaShoppingCart style={{ marginRight: "10px" }} /> Cart
        </h3>
        <h3 onClick={Order}>
          <FaShoppingCart style={{ marginRight: "10px" }} /> Order
        </h3>
        <h3 onClick={Bookmark}>
          <FaBookmark style={{ marginRight: "10px" }} /> Bookmark
        </h3>
      </div>
    </div>
  );
};

export default DashboardMenu;
