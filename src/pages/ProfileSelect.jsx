import "./css/Profiles.css";

const profiles = [
  {
    id: 1,
    name: "Elizabeth ❤️‍🩹",
    avatar: "/Newt.png",
  },
  {
    id: 2,
    name: "Eduardo",
    avatar: "/jon.png",
  },
];

function ProfileSelect({ onSelect }) {
  return (
    <div className="profile-screen">

      {/* LOGO ARRIBA IZQUIERDA */}
<div className="login-logo">
  LOVEFLIX
</div>

      <h1>¿Quién está viendo?</h1>

      <div className="profiles">
        {profiles.map((p) => (
          <div
            key={p.id}
            className="profile-card"
            onClick={() => onSelect(p)}
          >
            <img
              src={p.avatar}
              alt={p.name}
              className="profile-avatar"
            />
            <p>{p.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProfileSelect;