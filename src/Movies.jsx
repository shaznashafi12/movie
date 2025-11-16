import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import img from './images/mov.jpeg';

const Movies = () => {
  const [data, Setdata] = useState();
  const [search, Setsearch] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const response = await axios.get(`https://www.omdbapi.com/?s=${search}&apikey=a5ef1268`);
    Setdata(response.data);
  };

  return (
    <div
      className="flex flex-col items-center min-h-screen p-8 relative"
      style={{
        backgroundImage: `url(${img})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      <div className="relative z-10 w-full max-w-xl text-center">

        <h1 className="text-3xl font-bold text-red-900 mb-6">Movie <span className='text-white'>Finder</span></h1>

        <form onSubmit={handleSubmit} className="flex items-center gap-3 justify-center">
          
          <input
            type="search"
            placeholder="Search movies..."
            className="w-72 px-4 py-2 rounded-lg bg-white/20 backdrop-blur-md 
                       border border-white/30 text-white placeholder-gray-300 outline-none"
            value={search}
            onChange={(e) => Setsearch(e.target.value)}
          />

          <button
            type="submit"
            className="px-5 py-2 bg-red-900 text-white rounded-lg hover:bg-red-700 transition"
          >
            Search
          </button>
        </form>
      </div>

      {data?.Search?.length > 0 && (
        <div className="relative z-10 mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">

          {data.Search.map((movie) => (
            <div
              key={movie.imdbID}
              className="bg-white/10 backdrop-blur-md p-3 rounded-xl shadow-md 
                         hover:scale-105 transition"
            >
              <Link to={`/details/${movie.imdbID}`}>
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="w-full h-56 object-cover rounded-md"
                />
              </Link>

              <h2 className="text-white text-sm font-medium mt-2 line-clamp-2">
                {movie.Title}
              </h2>
            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default Movies;
