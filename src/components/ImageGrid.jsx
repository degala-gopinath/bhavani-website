/*
 * Uniform image grid (all tiles 4:5, posters shown in full with object-fit: contain).
 * Each tile is a button that opens the accessible lightbox.
 */
import {useState} from 'react';
import Picture from './Picture';
import Lightbox from './Lightbox';

export default function ImageGrid({items, columns = 'four', showCaptions = true, sizes}) {
  const [active, setActive] = useState(null);
  return (
    <>
      <ul className={`image-grid cols-${columns}`}>
        {items.map((item, i) => (
          <li key={item.id} style={{'--i': i % 12}}>
            <figure className="tile">
              <button type="button" className="tile-button" onClick={() => setActive(i)} aria-label={`View larger: ${item.caption || item.alt}`}>
                <Picture image={item} sizes={sizes || '(min-width: 1024px) 280px, (min-width: 640px) 45vw, 46vw'}/>
              </button>
              {showCaptions && item.caption && <figcaption>{item.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
      <Lightbox items={items} index={active} onClose={() => setActive(null)} onChange={setActive}/>
    </>
  );
}
