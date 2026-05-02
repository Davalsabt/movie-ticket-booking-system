import React from 'react';
import Booking from './Booking';

const movies = [
  {
    id: 1,
    name: 'KGF Chapter 2',
    time: '6:00 PM'
  },
  {
    id: 2,
    name: 'Avengers Endgame',
    time: '9:00 PM'
  }
];

function MovieList() {
  return (
    <div>
      {movies.map((movie) => (
        <div className="movie-card" key={movie.id}>
          <h2>{movie.name}</h2>
          <p>Show Time: {movie.time}</p>

          <Booking movie={movie.name} />
        </div>
      ))}
    </div>
  );
}

export default MovieList;