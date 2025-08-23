import React, { useState } from "react";
import productMain from "../assets/card/template.jpg";
import product2 from "../assets/slider/slider1.jpg";
import product3 from "../assets/slider/slider2.jpg";
import product4 from "../assets/slider/slider3.jpg";
import {
  FaChevronLeft,
  FaChevronRight,
  FaBookmark,
  FaWhatsapp,
} from "react-icons/fa";
import { BsCartPlusFill } from "react-icons/bs";
import { IoArrowBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const Detail = () => {
  const thumbnails = [productMain, product2, product3, product4];
  const [selectedImage, setSelectedImage] = useState(thumbnails[0]);
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  const handlePrev = () => {
    const newIndex = (index - 1 + thumbnails.length) % thumbnails.length;
    setIndex(newIndex);
    setSelectedImage(thumbnails[newIndex]);
  };

  const handleNext = () => {
    const newIndex = (index + 1) % thumbnails.length;
    setIndex(newIndex);
    setSelectedImage(thumbnails[newIndex]);
  };

  // const handleCart = () => {
  //   navigate("/dashboard/cart")
  // }


   const handleBack = () => {
    navigate("/")
  }

  return (
    <div id="detailcard">
      <div className="detail-container">
        <div className="product-header">
          <div className="detail-title">
            <h1>Detail Product</h1>
          </div>
          <div onClick={handleBack} className="button-back">
            <IoArrowBack size={20} />
            Back{" "}
          </div>
        </div>
        <div className="detail-product">
          <div className="image-section">
            <div className="main-image-wrapper">
              <button className="arrow left" onClick={handlePrev}>
                <FaChevronLeft />
              </button>
              <div className="main-image">
                <img src={selectedImage} alt="Selected Product" />
              </div>
              <button className="arrow right" onClick={handleNext}>
                <FaChevronRight />
              </button>
            </div>
            <div className="thumbnail-list">
              {thumbnails.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`Thumbnail ${i}`}
                  onClick={() => {
                    setSelectedImage(img);
                    setIndex(i);
                  }}
                  className={selectedImage === img ? "active" : ""}
                />
              ))}
            </div>
          </div>
          <div className="text-product">
            <h2>Name Product</h2>
            <div className="description-text">
              <h3>Description</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Voluptas minus repudiandae architecto aut...
              </p>
            </div>
            <div className="button-container">
              {/* <div onClick={handleCart} className="button-order">
                <BsCartPlusFill size={20} />
                <p>Cart</p>
              </div> */}
              <div className="button-chatme">
                <FaWhatsapp size={20} />
                Whatsapp {" "}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detail;
