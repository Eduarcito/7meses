import cover from '../data/cover.json';
import useAnniversaryGreeting from '../hooks/useAnniversaryGreeting';
import Icon from '../components/Icon';

const couple = { id: 'nosotros', name: 'Elizabeth & Eduardo', avatar: import.meta.env.BASE_URL + cover.file };
const profiles = ['Elizabeth', 'Eduardo'].map(name => ({ id: name.toLowerCase(), name, avatar: couple.avatar }));
export default function ProfileSelect({ onSelect }) {
  const greeting = useAnniversaryGreeting();
  return <main className="profile-screen anniversary-entry">
    <div className="wordmark profile-brand">LOVEFLIX</div>
    <div className="entry-layout"><div className="entry-copy"><span className="eyebrow">EDICIÓN ESPECIAL · NUESTRO PRIMER ANIVERSARIO</span>
      <h1>Elizabeth,<br />mi historia favorita<br /><em>es contigo.</em></h1>
      <p>Hay recuerdos que merecen volver a vivirse.<br />Y una persona con quien quiero seguir creándolos: tú.</p>
      <div className="entry-date"><span>07.10.2025</span><span aria-hidden="true">—</span><span>07.10.2026</span></div>
      <span className="entry-greeting">{greeting}</span>
      <span className="entry-signature">Con amor, Eduardo.</span>
    </div><div className="profile-center">
      <button className="couple-profile" onClick={() => onSelect(couple)} aria-label="Entrar como Elizabeth y Eduardo"><span className="entry-photo"><img src={couple.avatar} alt="Elizabeth y Eduardo juntos" fetchPriority="high" /><span className="entry-photo-caption">TÚ, YO Y TODO LO QUE NOS FALTA.</span></span><span>{couple.name}</span><small><Icon name="play" size={15} />Abrir nuestra historia</small></button>
      <p className="profile-note">Ponte cómoda. Esta sorpresa es para ti.</p>
      <details className="personal-profiles"><summary>Mis perfiles individuales</summary><p>Tus listas y tu progreso anteriores siguen aquí.</p><div>{profiles.map(profile => <button key={profile.id} onClick={() => onSelect(profile)}>{profile.name}</button>)}</div></details>
    </div></div>
    <footer className="profile-footer">UNA HISTORIA REAL. MI FAVORITA.</footer>
  </main>;
}
