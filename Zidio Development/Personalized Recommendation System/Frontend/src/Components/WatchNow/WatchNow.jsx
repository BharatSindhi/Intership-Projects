import React from 'react';
import './WatchNow.css';
import salaar from '../../Assets/salaar.jpg';

const movieList = Array.from({ length: 50 }, (_, index) => ({
  title: `Salaar ${index + 1}`,
  image: salaar,
}));

const WatchNow = () => {
  return (
    <div className="watch-now">
      <h2 className="section">Watch Now</h2>
      <div className="watch-now-grid">
        {movieList.map((movie, index) => (
          <div className="watch-card" key={index}>
            <img src={movie.image} alt={movie.title} />
            <h3>{movie.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WatchNow;
