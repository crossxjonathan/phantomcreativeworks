import React from "react";
import Slider from "react-slick";
import Slider1 from "../../assets/slider/slider1.jpg";
import Slider2 from "../../assets/slider/Slider2.jpg";
import Slider3 from "../../assets/slider/slider3.jpg";
import Slider4 from "../../assets/slider/slider4.jpg";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

const Carousel = () => {
  const NextArrow = ({ className, style, onClick }) => (
    <div
      className={className}
      style={{ ...style, zIndex: 1 }}
      onClick={onClick}
    />
  );

  const PrevArrow = ({ className, style, onClick }) => (
    <div
      className={className}
      style={{ ...style, zIndex: 1 }}
      onClick={onClick}
    />
  );

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
        responsive: [
          {
            breakpoint: 1024,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 1,
            },
          },
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
            },
          },
        ],
      },
    ],
  };

  return (
    <div id="carousel">
      <div className="carousel-wrapper">
        <Slider {...settings}>
          {[Slider1, Slider2, Slider3, Slider4].map((imgSrc, idx) => (
            <div key={idx}>
              <img
                src={imgSrc}
                alt={`Slide ${idx + 1}`}
                className="carousel-image"
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Carousel;
