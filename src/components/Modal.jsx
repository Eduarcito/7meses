import { useEffect, useRef } from 'react';
import Icon from './Icon';
export default function Modal({ children, title, onClose, onKeyDown, className = '' }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);
  return <dialog ref={dialog} aria-label={title} className={'dialog ' + className} onKeyDown={onKeyDown}
    onCancel={(event) => { event.preventDefault(); onClose(); }}
    onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="dialog-surface">
      <button autoFocus className="icon-button dialog-close" aria-label="Cerrar" onClick={onClose}><Icon name="close" /></button>
      {children}
    </div>
  </dialog>;
}
