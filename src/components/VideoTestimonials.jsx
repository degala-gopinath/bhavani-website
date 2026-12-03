/*
 * Student video testimonials — videos only (no names, branches or descriptions).
 *
 * Speed: nothing but a small WebP still is downloaded until a visitor taps play; the video
 * element is created only then. Playing one video pauses any other on the page.
 * Layout: swipeable row on phones (scroll-snap), three columns from tablet width up.
 */
import {useState} from 'react';
import Icon from './Icon';

function pauseOthers(e) {
  document.querySelectorAll('video.vt-video').forEach(v => { if (v !== e.currentTarget) v.pause(); });
}

function VideoCard({item, index, total}) {
  const [started, setStarted] = useState(false);
  const label = `Play student testimonial video ${index + 1} of ${total}`;
  return (
    <li className="vt-item" data-reveal data-delay={index * 120}>
      <div className={`vt-card${started ? ' is-playing' : ''}`}>
        {started ? (
          <video
            className="vt-video"
            src={item.src}
            poster={item.poster}
            width={item.width}
            height={item.height}
            controls
            autoPlay
            playsInline
            preload="auto"
            controlsList="nodownload"
            aria-label={`Student testimonial video ${index + 1} of ${total}`}
            onPlay={pauseOthers}
          />
        ) : (
          <button type="button" className="vt-poster" onClick={() => setStarted(true)} aria-label={label}>
            <img
              src={item.poster}
              srcSet={item.posterSrcSet}
              sizes="(min-width: 1024px) 340px, (min-width: 640px) 30vw, 72vw"
              width={item.width}
              height={item.height}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <span className="vt-play" aria-hidden="true"><Icon name="play" size={26}/></span>
          </button>
        )}
      </div>
    </li>
  );
}

export default function VideoTestimonials({items}) {
  if (!items?.length) return null;
  return (
    <ul className="vt-grid" aria-label="Student video testimonials">
      {items.map((item, i) => <VideoCard key={item.id} item={item} index={i} total={items.length}/>)}
    </ul>
  );
}
