import { useState } from 'react';
import Modal from './Modal';
import { validDate } from '../data/anniversary';
export default function Personalize({ settings, onSave, onClose }) {
  const [draft, setDraft] = useState(settings);
  const [message, setMessage] = useState('');
  const valid = validDate(draft.startDate) && draft.names.trim() && draft.letter.trim();
  function download() {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = 'loveflix-aniversario.json'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage('Copia descargada. Conserva este archivo para llevar tus textos a otro dispositivo.');
  }
  async function restore(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      if (file.size > 1000000) throw new Error();
      const data = JSON.parse(await file.text());
      if (!validDate(data.startDate) || typeof data.names !== 'string' || typeof data.letter !== 'string' ||
        !Array.isArray(data.messages) || data.messages.length !== 12 || !data.messages.every(v => typeof v === 'string')) throw new Error();
      setDraft({ startDate: data.startDate, names: data.names, letter: data.letter, messages: data.messages });
      setMessage('Copia cargada. Pulsa Guardar para aplicarla.');
    } catch { setMessage('No se pudo importar. Selecciona una copia JSON exportada desde LOVEFLIX.'); }
    event.target.value = '';
  }
  return <Modal title="Personalizar nuestra historia" onClose={onClose} className="editor-dialog">
    <form className="editor" onSubmit={(event) => { event.preventDefault(); if (valid) { onSave(draft); onClose(); } }}>
      <span className="eyebrow">DETRÁS DE CÁMARAS</span><h2>Esta historia la escribes tú.</h2>
      <p>Los cambios se guardan en este navegador. Exporta una copia para llevarlos a otro dispositivo. Para incluirlos al publicar, actualiza el contenido del proyecto con esa copia.</p>
      <label>Sus nombres<input required maxLength={100} value={draft.names} onChange={e => setDraft({ ...draft, names: e.target.value })} /></label>
      <label>Fecha en que comenzó todo<input required type="date" value={draft.startDate} onChange={e => setDraft({ ...draft, startDate: e.target.value })} /></label>
      <label>Tu carta<textarea required rows={10} maxLength={15000} value={draft.letter} onChange={e => setDraft({ ...draft, letter: e.target.value })} /></label>
      <details><summary>Dedicatorias de los 12 episodios</summary>
        {draft.messages.map((text, index) => <label key={index}>Mes {index + 1}<textarea rows={3} maxLength={3000} value={text}
          onChange={e => setDraft({ ...draft, messages: draft.messages.map((value, i) => i === index ? e.target.value : value) })} /></label>)}
      </details>
      <p role="status">{message}</p>
      <div className="button-group"><button type="submit" className="button primary" disabled={!valid}>Guardar cambios</button>
        <button type="button" className="button secondary" onClick={download} disabled={!valid}>Exportar copia</button>
        <label className="button secondary file-label">Importar copia<input type="file" accept=".json,application/json" onChange={restore} /></label>
      </div>
    </form>
  </Modal>;
}
