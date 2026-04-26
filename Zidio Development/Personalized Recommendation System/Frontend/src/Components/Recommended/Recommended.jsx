import React, { useState } from 'react';
import './Recommended.css';
import salaar from '../../Assets/salaar.jpg'; // Replace with actual images

const MOCK_MOVIES = {
  action: [
    { title: 'Salaar', image: salaar },
    { title: 'KGF', image: salaar },
    { title: 'Rebel', image: salaar },
    { title: 'Pushpa', image: salaar },
    { title: 'War', image: salaar },
    { title: 'Vikram', image: salaar },
  ],
  drama: [
    { title: 'Dear Zindagi', image: salaar },
    { title: 'Tamasha', image: salaar },
    { title: 'October', image: salaar },
    { title: 'Barfi', image: salaar },
    { title: 'Highway', image: salaar },
    { title: 'The Lunchbox', image: salaar },
  ],
  thriller: [
    { title: 'Drishyam', image: salaar },
    { title: 'Andhadhun', image: salaar },
    { title: 'Tumbbad', image: salaar },
    { title: 'Kahaani', image: salaar },
    { title: 'Talvar', image: salaar },
    { title: 'Badla', image: salaar },
  ],
  comedy: [
    { title: 'Hera Pheri', image: salaar },
    { title: '3 Idiots', image: salaar },
    { title: 'PK', image: salaar },
    { title: 'Welcome', image: salaar },
    { title: 'Chupke Chupke', image: salaar },
    { title: 'Phir Hera Pheri', image: salaar },
  ],
  'sci-fi': [
    { title: 'Krrish', image: salaar },
    { title: 'Robot', image: salaar },
    { title: '2.0', image: salaar },
    { title: 'Ra.One', image: salaar },
    { title: 'Attack', image: salaar },
    { title: 'Tik Tik Tik', image: salaar },
  ],
};

const Recommended = () => {
  const [selectedGenre, setSelectedGenre] = useState('');
  const [recommendedMovies, setRecommendedMovies] = useState([]);

  const handleChange = (e) => {
    const genre = e.target.value;
    setSelectedGenre(genre);
    setRecommendedMovies(MOCK_MOVIES[genre] || []);
  };

  return (
    <div className="recommended-container">
      <h2 className="recommended-title">🎬 Recommended For You</h2>

      <div className="input-group">
        <label htmlFor="genre-select">Choose Genre</label>
        <div className="custom-select-wrapper">
          <select
            id="genre-select"
            className="custom-select"
            value={selectedGenre}
            onChange={handleChange}
          >
            <option value="">-- Select Genre --</option>
            <option value="action">Action</option>
            <option value="drama">Drama</option>
            <option value="thriller">Thriller</option>
            <option value="comedy">Comedy</option>
            <option value="sci-fi">Sci-Fi</option>
          </select>
        </div>
      </div>

      {recommendedMovies.length > 0 && (
        <div className="recommended-grid">
          {recommendedMovies.map((movie, index) => (
            <div className="movie-card" key={index}>
              <img src={movie.image} alt={movie.title} />
              <h4>{movie.title}</h4>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Recommended;
