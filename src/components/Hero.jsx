import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import useAnniversaryGreeting from '../hooks/useAnniversaryGreeting';

export default function Hero({ cover, preview, onPlay, onSeason, names, paused }) {
  const greeting = useAnniversaryGreeting();
  const video = useRef(null);
  const [previewEnabled, setPreviewEnabled] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const media = video.current;
    if (!media) return;
    let timer;
    function sync() {
      clearTimeout(timer);
      if (paused || !previewEnabled || document.hidden) media.pause();
      else timer = setTimeout(() => media.play().catch(() => setPreviewEnabled(false)), 1200);
    }
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => { clearTimeout(timer); media.pause(); document.removeEventListener('visibilitychange', sync); };
  }, [paused, previewEnabled, failed]);
  return <section className="hero cinematic-hero" aria-label="Nuestra historia destacada">
    <img className="hero-image" src={cover} alt="Nuestra foto juntos" fetchPriority="high" />
    {!failed && <video className="hero-video" ref={video} src={preview} poster={cover} muted loop playsInline preload="none" aria-label="Previsualización del capítulo 1, sin sonido" onError={() => setFailed(true)} />}
    <div className="hero-shade" />
    <div className="hero-content"><div className="original"><b>L</b><span>UNA SERIE ORIGINAL DE LOVEFLIX</span></div>
      <h1>UN AÑO<br /><span>DE NOSOTROS.</span></h1>
      <div className="couple-signature"><img src={cover} alt="" /><span>{names}<small>Nuestra historia favorita.</small></span></div>
      <div className="hero-meta"><span className="match">100% nuestro</span><span>2025–2026</span><span>1 temporada</span><span>12 capítulos</span><span className="quality">HD</span></div>
      <p className="hero-description">Si pudiera volver al principio,<br />volvería a elegirte a ti.</p>
      <div className="button-group"><button className="button primary" onClick={onPlay}><Icon name="play" />Reproducir</button><button className="button secondary" onClick={onSeason}><Icon name="info" />Ver temporada</button></div>
      <p className="hero-start-note">Comenzar por el capítulo 1 · Octubre de 2025</p>
      <p className="hero-anniversary"><Icon name="heart" size={14} />{greeting}</p>
    </div>
    {!failed && <button className="preview-toggle" onClick={() => setPreviewEnabled(value => !value)} aria-pressed={previewEnabled}><Icon name={previewEnabled ? 'pause' : 'play'} size={17} />{previewEnabled ? 'Pausar avance' : 'Ver avance'}<span>Sin sonido</span></button>}
  </section>;
}
