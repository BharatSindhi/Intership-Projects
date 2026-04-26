import React from 'react';
import './Header.css';
import { FaUserCircle, FaBars } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

const Header = ({ toggleSidebar }) => (
  <header className="header">
    <div className="left-section">
      <FaBars className="menu-icon" size={22} onClick={toggleSidebar} />
      <NavLink to="/" className="logo-container">
        {/* <img src={logo} alt="Logo" className="logo" /> */}
        <span className="brand-text">Recommendation System</span>
      </NavLink>
    </div>

    <nav className="nav-links">
      <NavLink to="/Entertainment" className="nav-link">Entertainment</NavLink>
      <NavLink to="/Healthcare" className="nav-link">Healthcare</NavLink>
      <NavLink to="/Auth" className="nav-link user-icon-link">
        <FaUserCircle size={28} className="user-icon" />
      </NavLink>
    </nav>
  </header>
);

export default Header;
