import { episodeTitles, seasonMonth } from '../data/anniversary';
import Icon from './Icon';

const durationLabel = duration => Math.floor(duration / 60) + ':' + String(duration % 60).padStart(2, '0');

export default function SeasonEpisodes({ episodes, messages, progress, onPlay, onDedication }) {
  return <section className="season-episodes" aria-label="Episodios de la temporada 1">
    <div className="episodes-heading"><h2>Episodios</h2><span>Temporada 1</span></div>
    <p className="season-note">Un recap por mes calendario. Las fotos sin fecha están en «Fotos del álbum».</p>
    <div className="episode-list">{episodeTitles.map((title, index) => {
      const episode = episodes.find(item => item.episode === index + 1);
      const watched = episode && progress[episode.id];
      const resume = watched?.time > 3 && watched.time < watched.duration - 3;
      return <article className="episode-card" key={index}>
        <span className="episode-number">{String(index + 1).padStart(2, '0')}</span>
        <button className="episode-art episode-preview" disabled={!episode} onClick={() => onPlay(episode)} aria-label={'Reproducir capítulo ' + (index + 1) + ': ' + seasonMonth(index)}>
          {episode ? <><img src={episode.image} alt="" loading="lazy" /><span className="episode-preview-play"><Icon name="play" size={27} /></span></> : <b>{index + 1}</b>}
        </button>
        <div className="episode-copy"><span className="eyebrow">CAPÍTULO {index + 1} · {seasonMonth(index)}</span><h2>{title}</h2>
          <div className="episode-facts">{episode ? <><span>{episode.photoCount} fotos</span><span>{durationLabel(episode.duration)}</span><span>HD · Música original</span></> : <span>Recap en preparación</span>}</div>
          <p>{messages[index]}</p>
          <div className="episode-actions"><button className="button primary" disabled={!episode} onClick={() => onPlay(episode)}><Icon name="play" size={15} />{resume ? 'Continuar' : 'Reproducir'}</button><button className="button text-button" onClick={() => onDedication(index)}>Leer dedicatoria</button></div>
          {watched?.duration > 0 && <progress className="watch-progress episode-progress" value={watched.time} max={watched.duration} aria-label={'Progreso del capítulo ' + (index + 1)} />}
        </div>
      </article>;
    })}</div>
  </section>;
}
