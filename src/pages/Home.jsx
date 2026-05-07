import { useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Row from "../components/Row";
import Player from "../components/Player";

import { movies } from "../data/movies";

import "./css/Home.css";

function Home() {
  const [selectedMovie, setSelectedMovie] =
    useState(null);

  return (
    <div className="home">
      <Navbar />

      <Hero
        movie={movies[0]}
        openMovie={setSelectedMovie}
      />

      {/* PLAYER */}
      {selectedMovie && (
        <Player
          movie={selectedMovie}
          close={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}

export default Home;