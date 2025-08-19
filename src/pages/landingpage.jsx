import React, { useEffect } from "react";
import Carousel from "../component/carousel/carousel";
import AboutUs from "../component/about us/aboutus";
import Location from "../component/location/location";
import Ourclient from "../component/our client/ourclient";
import Templatelist from "../component/template/template";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const LandingPage = () => {
  useEffect(() => {
    // Scroll ke atas saat komponen pertama kali dimount
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Tampilkan notifikasi
    toast.success("Welcome!");
  }, []);

  return (
    <div id="LandingPage">
      <div className="container-LandingPage">
        <ToastContainer position="bottom-right" />
        <Carousel />
        <AboutUs />
        <Location />
        <Ourclient />
        <Templatelist />
      </div>
    </div>
  );
};

export default LandingPage;
