import { useState } from "react";
import "./css/Player.css";
import Intro from "./Intro";
import Ending from "./Ending";

function Player({ movie, close }) {
  const [phase, setPhase] = useState("intro"); 
  // intro | video | ending

  return (
    <div className="player-overlay">

      {phase === "intro" && (
        <Intro onFinish={() => setPhase("video")} />
      )}

      {phase === "video" && (
        <>
          <div
            className="player-backdrop"
            style={{ backgroundImage: `url(${movie.image})` }}
          />

          <div className="player-gradient" />

          <button className="close-btn" onClick={close}>
            ✕
          </button>

          <div className="player-content">
            <div className="player-video-wrapper">
              <video
                controls
                autoPlay
                onEnded={() => setPhase("ending")}
              >
                <source src={movie.video} type="video/mp4" />
              </video>
            </div>
          </div>
        </>
      )}

      {/* 🔥 AQUÍ ESTABA EL ERROR */}
      {phase === "ending" && (
        <Ending onClose={close} />
      )}

    </div>
  );
}

export default Player;