import Icon from './Icon';
export default function Navbar({ profile, onSwitch, view, onNavigate, query, onSearch, music }) {
  const links = [['home', 'Inicio'], ['episodes', 'Nuestra serie'], ['list', 'Mi lista']];
  const current = ['photos', 'videos'].includes(view) ? 'episodes' : view;
  return <header className="navbar">
    <button className="wordmark" onClick={() => onNavigate('home')} aria-label="LOVEFLIX, inicio">LOVEFLIX</button>
    <nav aria-label="Navegación principal">{links.map(([id, label]) =>
      <button key={id} className={current === id ? 'nav-active' : ''} aria-current={current === id ? 'page' : undefined} onClick={() => onNavigate(id)}>{label}</button>)}</nav>
    <div className="nav-tools">
      <label className="search-box"><Icon name="search" size={19} /><input aria-label="Buscar recuerdos" placeholder="Buscar recuerdos" value={query} onChange={e => onSearch(e.target.value)} /></label>
      {music}
      <button className="profile-switch" onClick={onSwitch} aria-label={'Cambiar perfil: ' + profile.name} title="Cambiar perfil"><img src={profile.avatar} alt="" /><span>{profile.name}</span><span aria-hidden="true">▾</span></button>
    </div>
  </header>;
}
