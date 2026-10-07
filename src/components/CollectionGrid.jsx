import { useState } from 'react';
import Card from './Card';

const monthLabel = month => month === 'unknown' ? 'Sin fecha' : new Intl.DateTimeFormat('es', { month: 'long', year: 'numeric' }).format(new Date(month + '-01T12:00:00'));

export default function CollectionGrid({ items, photosMode, onOpen, saved, onToggle, progress, initialAlbum = 'all' }) {
  const [month, setMonth] = useState('all');
  const [album, setAlbum] = useState(initialAlbum);
  const [limit, setLimit] = useState(48);
  const albumItems = album === 'all' ? items : items.filter(item => item.album === 'My world');
  const months = [...new Set(albumItems.map(item => item.takenAt?.slice(0, 7) || 'unknown'))].sort();
  const filtered = photosMode && month !== 'all' ? albumItems.filter(item => (item.takenAt?.slice(0, 7) || 'unknown') === month) : albumItems;
  return <>
    {photosMode && <div className="gallery-toolbar">
      <label>Álbum<select value={album} onChange={event => { setAlbum(event.target.value); setMonth('all'); setLimit(48); }}><option value="all">Todos nuestros recuerdos</option><option value="my-world">My world</option></select></label>
      <label>Fecha de la foto<select value={month} onChange={event => { setMonth(event.target.value); setLimit(48); }}><option value="all">Todos los meses</option>{months.map(value => <option key={value} value={value}>{monthLabel(value)}</option>)}</select></label>
      <span role="status">{filtered.length} {filtered.length === 1 ? 'foto' : 'fotos'}</span>
    </div>}
    <div className={'media-grid ' + (photosMode ? 'photo-grid' : '')}>{filtered.slice(0, limit).map(movie => <Card key={movie.id} movie={movie} onOpen={item => onOpen(item, filtered)} saved={saved.includes(movie.id)} onToggle={onToggle} progress={progress[movie.id]} />)}</div>
    {!filtered.length && <p className="gallery-status" role="status">No hay fotos para esta selección.</p>}
    {filtered.length > limit && <div className="gallery-more"><p>Mostrando {Math.min(limit, filtered.length)} de {filtered.length} recuerdos</p><button className="button secondary" onClick={() => setLimit(limit + 48)}>Mostrar más recuerdos</button></div>}
  </>;
}
