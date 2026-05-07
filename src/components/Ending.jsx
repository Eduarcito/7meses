import { useEffect } from "react";
import "./css/Ending.css";

function Ending({ onClose }) {

useEffect(() => {
  const audio = new Audio("/sounds/un-aplauso-para-esta-pareja-k-esta-enamorada.mp3");
  audio.volume = 1;

  audio.play().catch(() => {});

  return () => {
    audio.pause();
    audio.currentTime = 0;
  };
}, []);

  return (
    <div className="ending">

      <h1 className="ending-text">
        👏 Un aplauso para esa pareja que está enamoradaaaaaaa!!!! Haaaaaaay que viva el amooooooor que viva el amoooooooor besoooooooooo ❤️‍🩹
      </h1>

      <button className="ending-btn" onClick={onClose}>
        Volver al inicio
      </button>

    </div>
  );
}

export default Ending;