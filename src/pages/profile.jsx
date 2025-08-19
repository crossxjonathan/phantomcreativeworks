import React from "react";
import DashboardMenu from "../component/hoc/dashboardmenu";
import InputText from "../component/input/input";
import addimage from "../assets/dashboard/add-image.png";

const Profile = () => {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const years = Array.from(
    { length: 100 },
    (_, i) => new Date().getFullYear() - i
  );

  return (
    <div id="dashboard">
      <div className="dashboard-container">
        <DashboardMenu />
        <div className="profile-container">
          <div className="title-profile">
            <h2>Profile</h2>
          </div>
          <div className="form-profile">
            <div>
              <p>Photo Profile</p>
              <div className="add-image">
                <img src={addimage} alt="addimage" />
                <p>Upload Image</p>
              </div>
            </div>
            <div>
              <p>Full Name</p>
              <InputText
                id="name"
                type="name"
                placeholder="Fill in your name"
              />{" "}
            </div>
            <div>
              <p>Email</p>
              <InputText
                id="email"
                type="email"
                placeholder="Fill in your email"
              />
            </div>
            <div>
              <p>Phone Number</p>
              <InputText
                id="number"
                type="number"
                placeholder="Fill in your phone number"
              />
            </div>
            <div>
              <p>Birth Date</p>
              <div className="birth-date-select">
                <select name="day">
                  <option value="">Day</option>
                  {days.map((day) => (
                    <option key={day} value={day}>
                      {day}
                    </option>
                  ))}
                </select>
                <select name="month">
                  <option value="">Month</option>
                  {months.map((month, index) => (
                    <option key={month} value={index + 1}>
                      {month}
                    </option>
                  ))}
                </select>
                <select name="year">
                  <option value="">Year</option>
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="button-profile">Save</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
