/*
 * Image carousel = <Carousel> + the accessible <Lightbox>.
 * Tap a slide to view it larger, or pass `link` to make slides links.
 *
 *   <ImageCarousel label="Student work" items={images}/>
 *   <ImageCarousel label="Classroom" items={photos} variant="fade"/>
 *   <ImageCarousel label="Courses" items={posters} link={item => `/courses#${item.slug}`}/>
 *   Add `external` when the link goes to another website (opens in a new tab).
 */
import {useState} from 'react';
import {Link} from 'react-router-dom';
import Carousel from './Carousel';
import Lightbox from './Lightbox';
import Picture from './Picture';

export default function ImageCarousel({items, label, variant = 'slide', perView, interval, link, external = false, captions = true, sizes, className = ''}) {
  const [open, setOpen] = useState(null);
  const defaultSizes = variant === 'slide'
    ? '(min-width: 1280px) 290px, (min-width: 1024px) 31vw, (min-width: 640px) 44vw, 84vw'
    : '(min-width: 640px) 460px, 90vw';

  const renderItem = (item, i, load) => {
    // Slides far from view show a soft placeholder until they come close (saves mobile data).
    const pic = load ? <Picture image={item} sizes={sizes || defaultSizes}/> : <span className="slide-placeholder" aria-hidden="true"/>;
    let frame;
    if (link && external) {
      frame = <a className="slide-frame" href={link(item)} target="_blank" rel="noopener noreferrer" aria-label={item.caption || item.alt}>{pic}</a>;
    } else if (link) {
      frame = <Link className="slide-frame" to={link(item)} aria-label={item.caption || item.alt}>{pic}</Link>;
    } else {
      frame = (
        <button type="button" className="slide-frame" onClick={() => i >= 0 && setOpen(i)} aria-label={`View larger: ${item.caption || item.alt}`}>
          {pic}
        </button>
      );
    }
    return (
      <figure className="slide">
        {frame}
        {captions && item.caption && <figcaption>{item.caption}</figcaption>}
      </figure>
    );
  };

  return (
    <>
      <Carousel label={label} items={items} variant={variant} perView={perView} interval={interval} renderItem={renderItem} className={className}/>
      {!link && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onChange={setOpen}/>}
    </>
  );
}
