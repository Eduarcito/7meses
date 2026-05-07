import { useState } from "react";
import ProfileSelect from "./pages/ProfileSelect";
import Home from "./pages/Home";

function App() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSelect = (p) => {
    setLoading(true);

    // 🔥 efecto TV real (cambio de usuario)
    setTimeout(() => {
      setProfile(p);
      setLoading(false);
    }, 100);
  };

  if (loading) {
    return (
      <div className="tv-transition">
        <div className="tv-logo">LOVEFLIX</div>
        <div className="tv-spinner"></div>
      </div>
    );
  }

  if (!profile) {
    return <ProfileSelect onSelect={handleSelect} />;
  }

  return <Home profile={profile} />;
}

export default App;