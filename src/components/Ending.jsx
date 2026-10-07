import Icon from './Icon';
export default function Ending({ onClose, onReplay, onLetter, onNext }) {
  return <div className="ending"><span className="eyebrow">ESTA HISTORIA NO TERMINA AQUÍ</span><Icon name="heart" size={60} />
    <span className="ending-edition">07 · 10 · 2026</span><h2>Mi siguiente capítulo<br />también lo quiero contigo.</h2><p>{onNext ? 'Todavía nos quedan recuerdos por volver a vivir.' : 'Doce capítulos. Un primer año. Y una carta que guardé para ti.'}</p>
    <div className="button-group">{onNext && <button className="button primary" onClick={onNext}>Reproducir siguiente capítulo</button>}<button className={'button ' + (onNext ? 'secondary' : 'primary')} onClick={onLetter}>Una carta para ti</button>
      <button className="button secondary" onClick={onReplay}>Volver a ver</button><button className="button text-button" onClick={onClose}>Cerrar reproductor</button></div></div>;
}
