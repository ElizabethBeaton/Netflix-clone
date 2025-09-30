import React, { useState, useEffect } from "react";
import axios from "./axios";
import requests from "./requests";
import "./css/Banner.css"

function Banner() {
  const [movie, setMovie] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const response = await axios.get(requests.fetchNetflixOriginals);
      setMovie(
        response.data.results[
          Math.floor(Math.random() * response.data.results.length) // selects a random movie from the netflixOriginals to have as the banner
        ]
      );
      return response;
    }
    fetchData();
  }, []);

  console.log(movie);

  function truncate(str, n) { // shortening the amount of characters in the movie description in banner. Wrote the max number in return below
    return str?.length > n ? str.substr(0, n - 1) + "..." : str; // adding ... after reached max letters
  }

  return (
    <header
      className="banner"
      style={{
        backgroundSize: "cover",
        backgroundImage: `url("https://image.tmdb.org/t/p/original/${movie?.backdrop_path}")`,
        backgroundPosition: "center center",
      }}
    >
      <div class="banner__contents">
        <h1 className="banner__title">{movie?.title || movie?.name || movie?.original_name}</h1>
        <div className="banner__buttons">
            <button className="banner__button">Play</button>
            <button className="banner__button">My List</button>
        </div>

        <h1 className="banner__description">
            {truncate(movie?.overview, 150)} 
        </h1>
        {/* title */}
        {/* div */}
      </div>
      <div className="banner--fadeBottom"></div>
    </header>
  );
}

export default Banner;
