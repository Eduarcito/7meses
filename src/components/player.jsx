import { useCallback, useRef, useState } from 'react';
import Modal from './Modal';
import Intro from './Intro';
import Ending from './Ending';
export default function Player({ movie, close, progress, onProgress, onLetter, onNext, startAtZero = false }) {
  const [phase, setPhase] = useState(movie.isRecap ? 'video' : 'intro');
  const [error, setError] = useState(false);
  const video = useRef(null);
  const lastSaved = useRef(-1);
  const finishIntro = useCallback(() => setPhase('video'), []);
  function save() {
    const media = video.current;
    if (media && Number.isFinite(media.duration)) onProgress(movie.id, { time: media.currentTime, duration: media.duration });
  }
  function exit() { save(); close(); }
  return <Modal title={'Reproduciendo: ' + movie.title} onClose={exit} className="player-dialog">
    {phase === 'intro' && <Intro onFinish={finishIntro} />}
    {phase === 'video' && <div className="video-stage"><header><span className="wordmark">LOVEFLIX</span><h2>{movie.title}</h2></header>
      <video ref={video} src={movie.video} controls autoPlay playsInline preload="metadata"
        onLoadedMetadata={() => { if (!startAtZero && progress?.time > 0 && progress.time < video.current.duration - 3) video.current.currentTime = progress.time; }}
        onTimeUpdate={() => { const bucket = Math.floor(video.current.currentTime / 5); if (bucket !== lastSaved.current) { lastSaved.current = bucket; save(); } }}
        onPause={save} onError={() => setError(true)} onEnded={() => { onProgress(movie.id, { time: 0, duration: video.current.duration }); setPhase('ending'); }} />
      {error && <p role="alert">No se pudo cargar este video. <button className="button secondary" onClick={() => { setError(false); video.current.load(); }}>Reintentar</button></p>}
      <p>{movie.description}</p>
      {movie.isRecap && <div className="button-group"><button className="button secondary recap-download" onClick={() => { video.current.currentTime = 0; lastSaved.current = -1; save(); }}>Ver desde el principio</button><a className="button secondary recap-download" href={movie.video} download={'LOVEFLIX-T1-C' + String(movie.episode).padStart(2, '0') + '-' + movie.month + '.mp4'}>Descargar capítulo · MP4</a></div>}
      {movie.isRecap && <div className="player-next"><span>Temporada 1 · Capítulo {movie.episode} de 12</span><button className="button text-button" onClick={() => { save(); if (onNext) onNext(); else { close(); onLetter(); } }}>{onNext ? 'Siguiente capítulo →' : 'Tu sorpresa final →'}</button></div>}
    </div>}
    {phase === 'ending' && <Ending onClose={close} onReplay={() => setPhase('video')} onNext={onNext} onLetter={() => { close(); onLetter(); }} />}
  </Modal>;
}
