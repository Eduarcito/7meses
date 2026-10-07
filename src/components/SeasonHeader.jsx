import Icon from './Icon';

export default function SeasonHeader({ cover, view, onNavigate, onLetter }) {
  return <header className="season-header">
    <button className="season-back" onClick={() => onNavigate('home')}><Icon name="left" size={16} />Volver al inicio</button>
    <div className="season-overview"><img src={cover} alt="Nuestra foto de pareja" /><div><span className="eyebrow">LOVEFLIX ORIGINAL · TEMPORADA 1</span><h1>Un año de nosotros</h1><p>Octubre de 2025 — septiembre de 2026</p><span className="season-overview-meta">12 capítulos · Romance · Nuestra vida real</span></div></div>
    <nav className="season-tabs" aria-label="Contenido de la temporada">{[['episodes', 'Episodios'], ['photos', 'Fotos del álbum'], ['videos', 'Extras']].map(([id, label]) => <button key={id} onClick={() => onNavigate(id)} className={view === id ? 'active' : ''} aria-current={view === id ? 'page' : undefined}>{label}</button>)}<button onClick={onLetter}>Una carta para ti</button></nav>
  </header>;
}
