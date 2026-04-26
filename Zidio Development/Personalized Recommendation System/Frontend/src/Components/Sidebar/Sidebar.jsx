import React from 'react';
import './Sidebar.css';
import { FaHome, FaChartLine, FaCogs, FaInfoCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Sidebar = () => (
  <aside className="sidebar">
    <ul>
      <li>
        <Link to="/">
          <FaHome /> <span>Home</span>
        </Link>
      </li>
      <li>
        <Link to="/analytics">
          <FaChartLine /> <span>Analytics</span>
        </Link>
      </li>
      <li>
        <Link to="/settings">
          <FaCogs /> <span>Settings</span>
        </Link>
      </li>
      <li>
        <Link to="/about">
          <FaInfoCircle /> <span>About</span>
        </Link>
      </li>
    </ul>
  </aside>
);

export default Sidebar;
