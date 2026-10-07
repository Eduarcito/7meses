import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

// Melodía ambiental original sintetizada localmente; no requiere una canción externa.
export default function MusicButton({ paused }) {
  const context = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    if (!enabled || paused) return;
    const audio = context.current;
    let scheduled = audio.currentTime;
    let chord = 0;
    const notes = new Set();
    const chords = [[261.63,329.63,392], [220,261.63,329.63], [174.61,220,261.63], [196,246.94,293.66]];
    function schedule() {
      while (scheduled < audio.currentTime + 6) {
        chords[chord % chords.length].forEach((frequency, index) => {
          const oscillator = audio.createOscillator();
          notes.add(oscillator);
          const gain = audio.createGain();
          oscillator.type = 'sine';
          oscillator.frequency.value = frequency;
          const at = scheduled + index * 0.55;
          gain.gain.setValueAtTime(0, at);
          gain.gain.linearRampToValueAtTime(0.045, at + 0.7);
          gain.gain.exponentialRampToValueAtTime(0.0001, at + 4.5);
          oscillator.connect(gain); gain.connect(audio.destination);
          oscillator.start(at); oscillator.stop(at + 4.6);
          oscillator.onended = () => { notes.delete(oscillator); oscillator.disconnect(); gain.disconnect(); };
        });
        scheduled += 4.8; chord += 1;
      }
    }
    audio.resume().catch(() => {});
    schedule();
    const interval = setInterval(schedule, 2000);
    return () => {
      clearInterval(interval);
      notes.forEach(note => note.stop());
      audio.suspend().catch(() => {});
    };
  }, [enabled, paused]);
  useEffect(() => () => { context.current?.close().catch(() => {}); }, []);
  async function toggle() {
    try {
      if (!context.current) context.current = new AudioContext();
      if (!enabled) await context.current.resume();
      setEnabled(!enabled);
    } catch { setUnavailable(true); }
  }
  return <button className="icon-button music-button" onClick={toggle}
    aria-label={unavailable ? 'Audio no disponible en este navegador' : enabled ? 'Desactivar música' : 'Activar música instrumental'}
    aria-pressed={enabled} title={unavailable ? 'Audio no disponible' : 'Música instrumental'}>
    <Icon name={enabled && !paused ? 'sound' : 'mute'} />
  </button>;
}
