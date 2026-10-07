import { useRef, useState } from 'react';
import Icon from './Icon';
import Modal from './Modal';
import { photoUrl } from '../data/catalog';

export default function AnniversaryLetter({ text, onClose }) {
  const [opened, setOpened] = useState(false);
  const heading = useRef(null);
  function open() {
    setOpened(true);
    requestAnimationFrame(() => heading.current?.focus());
  }
  return <Modal title="Una carta para ti" onClose={onClose} className={'anniversary-letter ' + (opened ? 'is-open' : '')}>
    {!opened ? <div className="letter-envelope">
      <span className="eyebrow">HAY ALGO MÁS QUE QUIERO DECIRTE</span>
      <div className="envelope-art" aria-hidden="true"><span className="envelope-fold" /><span className="envelope-seal"><Icon name="heart" size={25} /></span></div>
      <h2>No todo cabe<br />en una fotografía.</h2>
      <p>Algunas cosas tenía que escribirlas para ti.</p>
      <button className="button letter-open-button" onClick={open}>Abrir mi carta<Icon name="right" size={17} /></button>
      <small>De Eduardo, con todo mi amor.</small>
    </div> : <article className="anniversary-paper">
      <div className="paper-heading"><span className="eyebrow">07 DE OCTUBRE · NUESTRO PRIMER AÑO</span><Icon name="heart" size={26} /></div>
      <h2 ref={heading} tabIndex={-1}>Para mi persona favorita.</h2>
      <div className="paper-photo"><img src={photoUrl('4.jpeg')} alt="Nuestro recuerdo juntos" /><span>Mi lugar favorito: contigo.</span></div>
      <p className="paper-message">{text}</p>
      <div className="paper-ending"><span>FIN DE LA PRIMERA TEMPORADA</span><strong>Continuará. Contigo.</strong><Icon name="heart" size={22} /></div>
      <button className="button paper-back" onClick={onClose}>Volver a nuestra historia</button>
    </article>}
  </Modal>;
}
