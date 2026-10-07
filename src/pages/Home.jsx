import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import CollectionGrid from '../components/CollectionGrid';
import Player from '../components/player';
import Modal from '../components/Modal';
import Icon from '../components/Icon';
import MusicButton from '../components/MusicButton';
import Personalize from '../components/Personalize';
import SeasonEpisodes from '../components/SeasonEpisodes';
import SeasonHeader from '../components/SeasonHeader';
import AnniversaryLetter from '../components/AnniversaryLetter';
import useStoredState from '../hooks/useStoredState';
import { catalog, movies, recaps, photos, photoUrl } from '../data/catalog';
import { defaults, episodeTitles, validDate, seasonMonth } from '../data/anniversary';

const validSettings = v => v && validDate(v.startDate) && typeof v.names === 'string' && typeof v.letter === 'string' && Array.isArray(v.messages) && v.messages.length === 12 && v.messages.every(m => typeof m === 'string');
const validProgress = v => v && typeof v === 'object' && !Array.isArray(v) && Object.values(v).every(p => p && Number.isFinite(p.time) && p.time >= 0 && Number.isFinite(p.duration) && p.duration >= 0);
const normalize = text => text.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export default function Home({ profile, onSwitch }) {
  const [view, setView] = useState('home');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [photoScope, setPhotoScope] = useState(null);
  const [playing, setPlaying] = useState(null);
  const [startAtZero, setStartAtZero] = useState(false);
  const [letter, setLetter] = useState(false);
  const [editor, setEditor] = useState(false);
  const [episode, setEpisode] = useState(null);
  const [settings, setSettings, settingsError] = useStoredState('loveflix-settings-v1', defaults, validSettings);
  const [saved, setSaved, savedError] = useStoredState('loveflix-list-' + profile.id, [], v => Array.isArray(v) && v.every(id => typeof id === 'string'));
  const [progress, setProgress, progressError] = useStoredState('loveflix-progress-' + profile.id, {}, validProgress);
  const toggle = id => setSaved(saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id]);
  const navigate = next => { setView(next); setQuery(''); setPhotoScope(null); window.scrollTo({ top: 0, behavior: 'instant' }); };
  const play = (movie, restart = false) => { setSelected(null); setEpisode(null); setStartAtZero(restart); setPlaying(movie); };
  const firstEpisode = recaps.find(item => item.episode === 1);
  const nextEpisode = playing?.isRecap ? recaps.find(item => item.episode === playing.episode + 1) : null;
  const isSearch = query.trim().length > 0;
  const results = catalog.filter(item => normalize(item.title + ' ' + item.description).includes(normalize(query.trim())));
  const gridItems = isSearch ? results : view === 'list' ? catalog.filter(item => saved.includes(item.id)) : view === 'videos' ? movies.filter(movie => !movie.isRecap) : photos;
  const titles = { videos: 'Extras de nuestra historia', photos: 'Fotos del álbum', list: 'Mi lista' };
  const inSeason = ['episodes', 'photos', 'videos'].includes(view) && !isSearch;
  const seasonHeader = <SeasonHeader cover={photoUrl('4.jpeg')} view={view} onNavigate={navigate} onLetter={() => setLetter(true)} />;
  const photoSequence = photoScope?.some(photo => photo.id === selected?.id) ? photoScope : photos;
  const selectedPhotoIndex = selected?.type === 'photo' ? photoSequence.findIndex(photo => photo.id === selected.id) : -1;
  function changePhoto(direction) { setSelected(photoSequence[(selectedPhotoIndex + direction + photoSequence.length) % photoSequence.length]); }
  function openCollectionItem(item, items) { setPhotoScope(items.filter(photo => photo.type === 'photo')); setSelected(item); }
  return <div className="home">
    <a className="skip-link" href="#main">Saltar al contenido</a>
    <Navbar profile={profile} onSwitch={onSwitch} view={view} onNavigate={navigate} query={query} onSearch={setQuery}
      music={<MusicButton paused={Boolean(playing)} />} />
    <main id="main">
      {view === 'home' && !isSearch ? <>
        <Hero cover={photoUrl('4.jpeg')} preview={import.meta.env.BASE_URL + 'episodes/season-1-preview.mp4'} names={settings.names} paused={Boolean(playing || selected || letter || editor)} onPlay={() => play(firstEpisode, true)} onSeason={() => navigate('episodes')} />
        <section className="season-shelf" aria-label="Temporadas"><h2>Nuestra serie</h2><button className="season-tile" onClick={() => navigate('episodes')} aria-label="Abrir temporada 1 y ver sus capítulos"><img src={photoUrl('4.jpeg')} alt="" loading="lazy" /><span className="season-tile-copy"><small>LOVEFLIX ORIGINAL</small><strong>Temporada 1</strong><span>Un año de nosotros</span><span className="season-tile-meta">Oct. 2025 — sept. 2026 · 12 capítulos</span></span><span className="season-tile-arrow"><Icon name="right" /></span></button></section>
      </> : view === 'episodes' && !isSearch ? <section className="collection-page season-page">{seasonHeader}<SeasonEpisodes episodes={recaps} messages={settings.messages} progress={progress} onPlay={play} onDedication={setEpisode} /></section> : <section className={'collection-page ' + (inSeason ? 'season-page' : '')}>
        {inSeason ? seasonHeader : <span className="eyebrow">{isSearch ? 'BUSCAR EN LOVEFLIX' : 'NUESTRA COLECCIÓN'}</span>}
        {inSeason ? <h2 className="season-content-title">{titles[view]}</h2> : <h1>{isSearch ? 'Resultados para “' + query + '”' : titles[view]}</h1>}
        <p className="collection-description">{gridItems.length} {gridItems.length === 1 ? 'recuerdo' : 'recuerdos'} · {view === 'list' && !isSearch ? 'Guardados para ' + profile.name : 'Para volver a vivirlo.'}</p>
        {gridItems.length ? <CollectionGrid key={view + ':' + query} items={gridItems} initialAlbum={view === 'photos' && !isSearch ? 'my-world' : 'all'} photosMode={view === 'photos' && !isSearch} onOpen={openCollectionItem} saved={saved} onToggle={toggle} progress={progress} />
          : <div className="empty-state"><Icon name={isSearch ? 'search' : 'plus'} size={40} /><h2>{isSearch ? 'No encontramos ese recuerdo.' : 'Tus favoritos empiezan aquí.'}</h2><p>{isSearch ? 'Prueba con “sonrisas”, “salidas” o “recuerdo”.' : 'Pulsa + en una foto o video para guardarlo en tu lista.'}</p><button className="button secondary" onClick={() => navigate('home')}>Explorar recuerdos</button></div>}
      </section>}
    </main>
    <footer className="site-footer"><div><span className="wordmark">LOVEFLIX</span><p>{settings.names} · Nuestra historia continúa.</p><small>Hecho con amor · Edición primer aniversario</small></div><button className="footer-edit" onClick={() => setEditor(true)}><Icon name="edit" size={16} />Personalizar nuestra historia</button></footer>
    {(settingsError || savedError || progressError) && <p className="storage-notice" role="status">El navegador no pudo guardar los cambios. Se conservarán mientras esta página esté abierta.</p>}
    {selected && <Modal title={selected.title} onClose={() => setSelected(null)} className={selected.type === 'photo' ? 'photo-dialog' : 'detail-dialog'}
      onKeyDown={event => { if (selected.type === 'photo') { if (event.key === 'ArrowLeft') changePhoto(-1); if (event.key === 'ArrowRight') changePhoto(1); } }}>
      {selected.type === 'photo' ? <div className="lightbox">
        <img src={selected.image} alt={selected.title} />
        <button className="icon-button photo-previous" aria-label="Foto anterior" onClick={() => changePhoto(-1)}><Icon name="left" /></button>
        <button className="icon-button photo-next" aria-label="Foto siguiente" onClick={() => changePhoto(1)}><Icon name="right" /></button>
        <div className="photo-bottom"><span>{selectedPhotoIndex + 1} / {photoSequence.length} · {selected.title}{selected.dateLabel && <small className="photo-date">{selected.dateLabel}</small>}</span><button className="button secondary" onClick={() => toggle(selected.id)}><Icon name={saved.includes(selected.id) ? 'check' : 'plus'} />Mi lista</button></div>
      </div> : <><div className="detail-cover"><img src={selected.image} alt="" /><span className="wordmark">LOVEFLIX</span></div><div className="detail-copy"><span className="eyebrow">NUESTRA HISTORIA · VIDEO</span><h2>{selected.title}</h2><div className="button-group"><button className="button primary" onClick={() => play(selected)}><Icon name="play" />{progress[selected.id]?.time > 3 ? 'Continuar' : 'Reproducir'}</button><button className="button secondary" onClick={() => toggle(selected.id)}><Icon name={saved.includes(selected.id) ? 'check' : 'plus'} />Mi lista</button></div><p>{selected.description}</p><small>Protagonistas: {settings.names}<br />Géneros: Romance, vida real, nuestra historia.</small></div></>}
    </Modal>}
    {playing && <Player key={playing.id} movie={playing} startAtZero={startAtZero} close={() => setPlaying(null)} progress={progress[playing.id]} onProgress={(id, value) => setProgress({ ...progress, [id]: value })} onLetter={() => setLetter(true)} onNext={nextEpisode ? () => play(nextEpisode, true) : undefined} />}
    {letter && <AnniversaryLetter text={settings.letter} onClose={() => setLetter(false)} />}
    {episode !== null && <Modal title={episodeTitles[episode]} onClose={() => setEpisode(null)} className="episode-dialog"><div className="episode-detail"><span className="episode-large-number">{String(episode + 1).padStart(2, '0')}</span><span className="eyebrow">TEMPORADA 1 · {seasonMonth(episode)}</span><h2>{episodeTitles[episode]}</h2><p>{settings.messages[episode]}</p>{recaps.find(item => item.episode === episode + 1) && <button className="button primary" onClick={() => play(recaps.find(item => item.episode === episode + 1))}><Icon name="play" />Ver el recap de este mes</button>}<div className="button-group"><button className="button secondary" disabled={episode === 0} onClick={() => setEpisode(episode - 1)}><Icon name="left" />Anterior</button><button className="button secondary" onClick={() => { if (episode === 11) { setEpisode(null); setLetter(true); } else setEpisode(episode + 1); }}>{episode === 11 ? 'La carta final' : 'Siguiente dedicatoria'}<Icon name="right" /></button></div></div></Modal>}
    {editor && <Personalize settings={settings} onSave={setSettings} onClose={() => setEditor(false)} />}
  </div>;
}
