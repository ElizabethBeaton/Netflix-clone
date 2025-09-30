import React, { useState, useEffect } from "react";
import axios from "./axios";
import "./css/Row.css";
import YouTube from "react-youtube";
import movieTrailer from 'movie-trailer'

const base_url = "https://image.tmdb.org/t/p/original/"; // this is a base url we need, where the images will then be appended to

function Row({ title, fetchUrl, isLargeRow }) {
  // title is the row heading, fetchurl is the endpoint of the path you want to GET
  const [movies, setMovies] = useState([]);
  const [trailerUrl, setTrailerUrl] = useState("")

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(fetchUrl); // fetches data from TMDB
      setMovies(request.data.results); 
      return request;
    }
    fetchData();
  }, [fetchUrl]);

  const opts = {
    height: "390",
    width: "100%",
    playerVars: {
        autoplay: 1,
    }
  }

  const handleClick = (movie) => {
    if (trailerUrl) { // if there was already a trailer url open, then clear it when you click it twice
        setTrailerUrl('');
    } else {
        movieTrailer(movie?.title || "")
        .then(url => {
            const urlParams = new URLSearchParams(new URL(url).search);
            setTrailerUrl(urlParams.get('v'))
        })
        .catch((error) => console.log(error))
    }
  } 

  console.table(movies);
  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row__posters">
        {movies.map((movie) => (
          <img
            key={movie.id}
            onClick={() => handleClick(movie)}
            className={`row__poster ${isLargeRow && "row__posterLarge"}`}
            src={`${base_url}${
              isLargeRow ? movie.poster_path : movie.backdrop_path
            }`}
            alt={movie.name}
          />
        ))}
      </div>
      {trailerUrl && <YouTube videoId={trailerUrl} opts={opts}/>}
    </div>
  );
}

export default Row;
