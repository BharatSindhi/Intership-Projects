import React from 'react';
import './TopTrendingMovie.css';
import salaar from '../../Assets/salaar.jpg';

const movies = [
  {
    title: 'Salaar',
    director: 'Prashanth Neel',
    genre: 'Action, Thriller',
    rating: 4.5,
    image: salaar
  },
  { title: 'Salaar 2', director: 'Prashanth Neel', genre: 'Action', rating: 4.4, image: salaar },
  { title: 'Rebel', director: 'S. S. Rajamouli', genre: 'Action, Drama', rating: 4.7, image: salaar },
  { title: 'KGF', director: 'Prashanth Neel', genre: 'Drama, Action', rating: 4.8, image: salaar },
  { title: 'Pushpa', director: 'Sukumar', genre: 'Action, Crime', rating: 4.6, image: salaar },

    
];

const TopTrendingMovie = () => {
  return (
    <div className='top-trending-wrapper'>
      <h2 className='section-title'>Top Trending Movies</h2>
      <div className='top-trending-movie'>
        {movies.map((movie, index) => (
          <div className="card" key={index}>
            <img src={movie.image} alt={`${movie.title} poster`} />
            <h2>{movie.title}</h2>
            <h3>{movie.director}</h3>
            <p>{movie.genre}</p>
            <p>{movie.rating} ⭐ Rate</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopTrendingMovie;
