/*
 * Accessible image lightbox built on the native <dialog> element:
 * focus is trapped inside, Escape closes it, focus returns to the clicked image,
 * ← / → keys move between images. No external library.
 */
import {useEffect, useRef} from 'react';
import Icon from './Icon';

export default function Lightbox({items, index, onClose, onChange}) {
  const dialog = useRef(null);
  const open = index !== null && index >= 0;
  const item = open ? items[index] : null;

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const go = step => onChange((index + step + items.length) % items.length);

  const onKeyDown = e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  };

  // Clicking the dark backdrop (outside the content) closes the dialog.
  const onClick = e => { if (e.target === dialog.current) onClose(); };

  return (
    <dialog ref={dialog} className="lightbox" aria-label="Image viewer" onClose={onClose} onCancel={onClose} onKeyDown={onKeyDown} onClick={onClick}>
      {item && (
        <div className="lightbox-inner">
          <button type="button" className="lightbox-close" onClick={onClose} aria-label="Close image viewer" autoFocus><Icon name="close" size={22}/></button>
          <figure>
            <img src={item.full} alt={item.alt} width={item.width} height={item.height}/>
            <figcaption>
              <span>{item.caption}</span>
              <span className="lightbox-count">{index + 1} / {items.length}</span>
            </figcaption>
          </figure>
          {items.length > 1 && (
            <>
              <button type="button" className="lightbox-nav prev" onClick={() => go(-1)} aria-label="Previous image"><Icon name="chevronLeft" size={26}/></button>
              <button type="button" className="lightbox-nav next" onClick={() => go(1)} aria-label="Next image"><Icon name="chevronRight" size={26}/></button>
            </>
          )}
        </div>
      )}
    </dialog>
  );
}
