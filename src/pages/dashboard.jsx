import React from "react";
import DashboardMenu from "../component/hoc/dashboardmenu";
import imageprofile from "../assets/dashboard/image-default.png";
import { FaPencilAlt } from "react-icons/fa"; 

const Dashboard = () => {
  return (
    <div id="dashboard">
      <div className="dashboard-container">
        <DashboardMenu />
        <div className="dashboard-main">
          <div>
            <h2>John Doe</h2>
            <p>johndoe@gmail.com</p>
          </div>
          <div className="image-profile">
            <img src={imageprofile} alt="imageprofile" />
          </div>
          <div>
            <h1>12:00 AM</h1>
          </div>
          <div className="edit-background">
            <FaPencilAlt size={18} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
