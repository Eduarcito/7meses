import { useRef } from 'react';
import Card from './Card';
import Icon from './Icon';
export default function Row({ title, subtitle, movies, onOpen, saved, onToggle, progress = {} }) {
  const row = useRef(null);
  if (!movies.length) return null;
  function move(direction) { row.current.scrollBy({ left: direction * row.current.clientWidth * 0.85, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); }
  return <section className="catalog-row"><div className="row-heading"><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>
    <div className="row-controls"><button className="icon-button" aria-label={'Anterior en ' + title} onClick={() => move(-1)}><Icon name="left" size={18} /></button><button className="icon-button" aria-label={'Siguiente en ' + title} onClick={() => move(1)}><Icon name="right" size={18} /></button></div>
    </div><div className="row-track" ref={row}>{movies.map(movie => <Card key={movie.id} movie={movie} onOpen={onOpen} saved={saved.includes(movie.id)} onToggle={onToggle} progress={progress[movie.id]} />)}</div>
  </section>;
}
