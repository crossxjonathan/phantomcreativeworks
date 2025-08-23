import React, { useState } from 'react'
import DashboardMenu from '../component/hoc/dashboardmenu'
import Card from '../component/card/card';
import CardBookmark from '../component/card/card bookmark';

const Bookmark = () => {
  const [showAll, setShowAll] = useState(false);

  const allCards = Array.from({ length: 12 }, (_, index) => <CardBookmark key={index} />);
  const visibleCards = showAll ? allCards : allCards.slice(0, 6);

    const toggleShowAll = () => {
    setShowAll(!showAll);
  };
  
  return (
    <div id='dashboard'>
        <div className="dashboard-container">
        <DashboardMenu/>
        <div className="bookmark-container">
          <div className='title-bookmark'>
            <h2>Bookmark</h2>
          </div>
          <div className="bookmark-card">
          {visibleCards}
        </div>

        <div className="see-more-button-container">
          <button className="see-more-button" onClick={toggleShowAll}>
            {showAll ? "See Less" : "See More"}
          </button>
        </div>
        </div>
      </div>
    </div>
  )
}

export default Bookmark