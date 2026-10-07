import { lazy, Suspense, useState } from 'react';
import ProfileSelect from './pages/ProfileSelect';
import './App.css';
const Home = lazy(() => import('./pages/Home'));

export default function App() {
  const [profile, setProfile] = useState(null);
  return profile
    ? <Suspense fallback={<main className="profile-screen"><span role="status">Preparando nuestra historia…</span></main>}><Home key={profile.id} profile={profile} onSwitch={() => setProfile(null)} /></Suspense>
    : <ProfileSelect onSelect={setProfile} />;
}
