import { useState } from "react";
import "./css/Hero.css";

function Hero({ movie, openMovie }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <header
        className="hero"
        style={{ backgroundImage: `url(${movie.image})` }}
      >
        <div className="overlay">
          <div className="hero-content">
            <h1>{movie.title}</h1>

            <p>{movie.description}</p>

            <div className="hero-buttons">
              <button
                className="play-btn"
                onClick={() => openMovie(movie)}
              >
                ▶ Reproducir
              </button>

              {/* 🔥 BOTÓN MODAL */}
              <button
                className="info-btn"
                onClick={() => setShowModal(true)}
              >
                ℹ Más Información
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 🔥 MODAL NETFLIX STYLE */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>

            <img src={movie.image} alt={movie.title} />

            <h2>{movie.title}</h2>

            <p>{movie.description}</p>

            <button
              className="modal-close"
              onClick={() => setShowModal(false)}
            >
              ✕
            </button>

          </div>
        </div>
      )}
    </>
  );
}

export default Hero;