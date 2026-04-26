import React from 'react';
import './Main.css';
import recommended from '../../Assets/recommended.jpg';

const Main = () => {
  return (
    <div className="main-container">
      <img src={recommended} alt="Recommended Section" />
    </div>
  );
};

export default Main;
