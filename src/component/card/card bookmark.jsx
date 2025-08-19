import React, { useState } from "react";
import imagecard from "../../assets/card/template.jpg";
import { useNavigate } from "react-router-dom";

const CardBookmark = () => {
  const [selected, setSelected] = useState(false);
  const navigate = useNavigate()

  const detailCard = () => {
    navigate('/dashboard/detail')
  }

  const toggleStar = () => {
    setSelected(!selected);
  };

  return (
    <div id="dashboard">
      <div className="cardbookmark-container">
        <div className="card-image">
          <img src={imagecard} alt="imagecard" />
        </div>
        <div className="card-title">
          <h3>Card Name</h3>
        </div>
        {/* <div className="card-description">
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum qui
            distinctio corrupti quibusdam commodi at vel eius excepturi
            laudantium inventore enim ipsam iure, corporis pariatur aperiam
            recusandae voluptates perferendis nisi.
          </p>
        </div> */}
        <div className="cardbutton-container">
          {/* <div className="button-green">Order</div> */}
          <div onClick={detailCard} className="button-yellow">View</div>
          <button className={`star-button ${selected ? "selected" : ""}`} onClick={toggleStar}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill={selected ? "#FFD700" : "none"}
              stroke="#FFD700"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 
                               17 14.14 18.18 21.02 
                               12 17.77 5.82 21.02 
                               7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardBookmark;
