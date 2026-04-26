import React, { useState } from 'react';
import './Entertainment.css';
import Footer from '../../Components/Footer/Footer';
import Sidebar from '../../Components/Sidebar/Sidebar';
import Header from '../../Components/Header/Header';
import TopTrendingMovie from '../../Components/TopTrendingMovie/TopTrendingMovie';
import WatchNow from '../../Components/WatchNow/WatchNow';
import Recommended from '../../Components/Recommended/Recommended.JSX';

const Entertainment = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className='app-container'>
      <Header toggleSidebar={() => setIsSidebarOpen(prev => !prev)} />
      <div className="body-section">
        {isSidebarOpen && <Sidebar />}
        <div className="main-contents">
          <TopTrendingMovie/>
          <WatchNow/>
          <Recommended/>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Entertainment;
