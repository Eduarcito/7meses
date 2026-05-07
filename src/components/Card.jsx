import { useState } from "react";
import Player from "./Player";
import "./css/Card.css";

function Card({ movie }) {
    const [showVideo, setShowVideo] = useState(false);

    return (
    <>
        <div className="card" onClick={() => setShowVideo(true)}>
        <img src={movie.image} alt={movie.title} />

        <div className="card-info">
            <h3>{movie.title}</h3>
        </div>
        </div>

        {showVideo && (
        <Player movie={movie} close={() => setShowVideo(false)} />
        )}
    </>
    );
}

export default Card;