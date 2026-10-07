import Icon from './Icon';
export default function Card({ movie, onOpen, saved, onToggle, progress }) {
  return <article className="media-card">
    <button className="card-open" onClick={() => onOpen(movie)} aria-label={'Abrir ' + movie.title}>
      <img src={movie.image} alt="" loading="lazy" decoding="async" />
      <span className="card-brand" aria-hidden="true">L</span>
      <span className="card-type">{movie.isRecap ? 'CAPÍTULO ' + String(movie.episode).padStart(2, '0') : movie.type === 'video' ? 'VIDEO' : 'RECUERDO'}</span>
      <span className="card-caption"><strong>{movie.title}</strong><small>{movie.isRecap ? movie.photoCount + ' fotos · Música original' : movie.type === 'video' ? 'Nuestra historia en movimiento' : movie.dateLabel || 'Un instante para siempre'}</small></span>
      <span className="card-play"><Icon name={movie.type === 'video' ? 'play' : 'search'} /></span>
    </button>
    <button className="save-card icon-button" aria-label={(saved ? 'Quitar de mi lista: ' : 'Añadir a mi lista: ') + movie.title} aria-pressed={saved} onClick={() => onToggle(movie.id)}><Icon name={saved ? 'check' : 'plus'} size={18} /></button>
    {progress?.duration > 0 && <progress className="watch-progress" value={progress.time} max={progress.duration} aria-label={'Progreso de ' + movie.title} />}
  </article>;
}
