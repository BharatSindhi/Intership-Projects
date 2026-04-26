import React, { useState } from 'react';
import './Healthcare.css'
import Footer from '../../Components/Footer/Footer';
import Sidebar from '../../Components/Sidebar/Sidebar';
import Header from '../../Components/Header/Header';
import HealthcareRecommended from '../../Components/HealthcareRecommended/HealthcareRecommended';
const Healthcare = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  return (
   <div className='app-container'>
      <Header toggleSidebar={() => setIsSidebarOpen(prev => !prev)} />
      <div className="body-section">
        {isSidebarOpen && <Sidebar />}
        <div className="main-contents">
          <HealthcareRecommended/>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Healthcare
