import { useEffect, useState } from "react";
import "./css/Intro.css";

function Intro({ onFinish }) {
  const [stage, setStage] = useState(0);
  // 0 = negro, 1 = flash, 2 = L, 3 = logo completo

  useEffect(() => {
    const audio = new Audio("/sounds/nouveau-jingle-netflix.mp3");
    audio.volume = 1;

    audio.play().catch(() => {});

    const t1 = setTimeout(() => setStage(1), 300);
    const t2 = setTimeout(() => setStage(2), 1200);
    const t3 = setTimeout(() => setStage(3), 2400);

    const t4 = setTimeout(() => {
      onFinish();
    }, 4200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  return (
    <div className={`intro-screen stage-${stage}`}>
      <div className="red-flash" />

      <div className={`logo ${stage >= 2 ? "show" : ""}`}>
        <span className={`letter-l ${stage >= 2 ? "grow" : ""}`}>L</span>

        <span className={`rest ${stage >= 3 ? "show" : ""}`}>
          OVEFLIX
        </span>
      </div>
    </div>
  );
}

export default Intro;