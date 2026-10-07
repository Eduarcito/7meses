import { useEffect, useState } from 'react';
import { dateLabel, getDates } from '../data/anniversary';
export default function Anniversary({ startDate, names }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => { const timer = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(timer); }, []);
  const { start, anniversary } = getDates(startDate);
  const left = Math.max(0, anniversary.getTime() - now);
  const units = [
    [Math.floor(left / 86400000), 'días'], [Math.floor(left / 3600000) % 24, 'horas'],
    [Math.floor(left / 60000) % 60, 'minutos'], [Math.floor(left / 1000) % 60, 'segundos'],
  ];
  return <section className="anniversary-banner" aria-label="Nuestro aniversario">
    <div><span className="eyebrow">NUESTRO GRAN ESTRENO</span><h2>{left ? 'Lo mejor está por llegar.' : 'Un año de nosotros.'}</h2>
      <p>{names} · {dateLabel(anniversary)}</p><small>Desde el {dateLabel(start)}</small></div>
    <div className="countdown" aria-label={left ? 'Cuenta regresiva al primer aniversario' : '¡Feliz primer aniversario!'}>
      {left ? units.map(([value, label]) => <div key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>)
        : <strong className="anniversary-wish">Nuestra historia continúa ♡</strong>}
    </div>
  </section>;
}
