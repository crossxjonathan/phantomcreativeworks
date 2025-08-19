import React, { useEffect, useState } from "react";
import Card from "../card/card";
import Aos from "aos";


const Templatelist = () => {
  const [showAll, setShowAll] = useState(false);

  const allCards = Array.from({ length: 12 }, (_, index) => <Card key={index} />);
  const visibleCards = showAll ? allCards : allCards.slice(0, 6);

  const toggleShowAll = () => {
    setShowAll(!showAll);
  };

  useEffect(() => {
      Aos.init({
        offset: 400,
        duration: 1000, // durasi animasi (ms)
        once: false, // animasi hanya muncul sekali
      });
    }, []);

  return (
    <div id="templatelist">
      <div className="templatelist-container" data-aos="fade-right">
        <div className="templatelist-title">
          <h1>Template List</h1>
        </div>
        <div className="template-card">
          {visibleCards}
        </div>

        <div className="see-more-button-container">
          <button className="see-more-button" onClick={toggleShowAll}>
            {showAll ? "See Less" : "See More"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Templatelist;
