import React, { useState } from 'react';
import Header from '../../Components/Header/Header';
import Sidebar from '../../Components/Sidebar/Sidebar';
import Footer from '../../Components/Footer/Footer';
import './Home.css'
import Main from '../../Components/Main/Main';
const Home = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="app-container">
      <Header toggleSidebar={() => setIsSidebarOpen(prev => !prev)} />
      
      <div className="body-section">
        {isSidebarOpen && <Sidebar />}
        <div className="main-content">
         <Main/>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Home;
