/*
 * Carousel — one reusable, dependency-free component.
 *
 *   variant="slide"  cards in a row (on phones the next card peeks in to invite a swipe)
 *   variant="fade"   one slide at a time with a soft cross-fade
 *
 * Automatic sliding with a seamless loop, previous / next buttons, pagination dots, swipe,
 * ← → keys and a pause button. Autoplay pauses on hover / focus, when the carousel is off screen
 * and when the tab is hidden; it is off for visitors who prefer reduced motion.
 *
 * Speed: images are loaded only for slides that are visible or next in line.
 *
 *   <Carousel label="Courses" items={list} renderItem={(item, index, load) => …}/>
 *   perView={[mobile, ≥640px, ≥1024px, ≥1280px]}   e.g. [1.15, 2.2, 3, 4]   (slide variant)
 */
import {useCallback, useEffect, useRef, useState} from 'react';
import {prefersReducedMotion} from '../utils/motion';
import Icon from './Icon';

const CLONES = 4; // copies at each end of the track → seamless looping

export default function Carousel({
  items,
  renderItem,
  label,
  variant = 'slide',
  perView = [1.15, 2.2, 3, 3],
  interval = 5000,
  autoplay = false,
  className = '',
  getKey = (item, i) => item?.id ?? i
}) {
  const n = items.length;
  const lookAhead = Math.ceil(Math.max(...perView)) + 1;
  const [index, setIndex] = useState(0); // may step one past either end onto a clone
  const [animate, setAnimate] = useState(true);
  const [playing, setPlaying] = useState(autoplay);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [seen, setSeen] = useState(() => new Set(Array.from({length: Math.min(n, lookAhead + 1)}, (_, i) => i)));
  const root = useRef(null);
  const busy = useRef(false);
  const drag = useRef(null);
  const dragged = useRef(false);

  const wrap = i => ((i % n) + n) % n;
  const active = wrap(index);

  useEffect(() => {
    if (prefersReducedMotion()) { setReduced(true); setPlaying(false); }
  }, []);

  // Remember which slides have been near the view, so their images load once and stay.
  useEffect(() => {
    setSeen(prev => {
      const next = new Set(prev);
      for (let k = -1; k <= lookAhead; k += 1) next.add(wrap(active + k));
      return next.size === prev.size ? prev : next;
    });
  }, [active, lookAhead]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setVisible(true); return undefined; }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {threshold: 0.3});
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const go = useCallback(step => {
    if (busy.current || n < 2) return;
    if (variant === 'slide' && !reduced) {
      busy.current = true;
      setAnimate(true);
      setIndex(i => i + step);
    } else {
      setIndex(i => ((i + step) % n + n) % n);
    }
  }, [n, variant, reduced]);

  const goTo = i => {
    if (busy.current) return;
    setAnimate(!reduced);
    setIndex(i);
  };

  // After moving onto a clone, jump without animation to the matching real slide.
  const settle = () => {
    busy.current = false;
    if (index >= n || index < 0) {
      setAnimate(false);
      setIndex(wrap(index));
    }
  };
  const onTransitionEnd = e => {
    if (e.target === e.currentTarget && e.propertyName === 'transform') settle();
  };
  useEffect(() => {
    if (animate) return undefined;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    return () => cancelAnimationFrame(id);
  }, [animate]);
  useEffect(() => { // safety net if transitionend never fires (e.g. tab hidden mid-slide)
    if (variant !== 'slide') return undefined;
    const t = setTimeout(settle, 1000);
    return () => clearTimeout(t);
  }, [index]); // eslint-disable-line react-hooks/exhaustive-deps

  const running = playing && visible && !hovered && n > 1;
  useEffect(() => {
    if (!running) return undefined;
    const t = setTimeout(() => { if (!document.hidden) go(1); }, interval);
    return () => clearTimeout(t);
  }, [running, index, interval, go]);

  // Swipe
  const onPointerDown = e => { drag.current = {x: e.clientX, y: e.clientY, moved: false}; };
  const onPointerMove = e => { if (drag.current && Math.abs(e.clientX - drag.current.x) > 8) drag.current.moved = true; };
  const onPointerUp = e => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    dragged.current = d.moved;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - d.y)) go(dx < 0 ? 1 : -1);
  };
  const onClickCapture = e => {
    if (dragged.current) { e.preventDefault(); e.stopPropagation(); dragged.current = false; }
  };
  const onKeyDown = e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  };

  let slides;
  if (variant === 'slide') {
    const offset = n > 1 ? Math.min(CLONES, n) : 0;
    const cells = n > 1
      ? [...items.slice(-offset).map((it, i) => ({it, real: n - offset + i, clone: `a${i}`})),
        ...items.map((it, i) => ({it, real: i})),
        ...items.slice(0, offset).map((it, i) => ({it, real: i, clone: `b${i}`}))]
      : items.map((it, i) => ({it, real: i}));
    slides = (
      <div className={`carousel-track${animate ? ' is-animated' : ''}`} style={{'--pos': index + offset}} onTransitionEnd={onTransitionEnd}>
        {cells.map(({it, real, clone}) => (
          <div
            key={clone ? `clone-${clone}` : getKey(it, real)}
            className="carousel-cell"
            role={clone ? undefined : 'group'}
            aria-roledescription={clone ? undefined : 'slide'}
            aria-label={clone ? undefined : `${real + 1} of ${n}`}
            aria-hidden={clone ? 'true' : undefined}
            {...(clone ? {inert: ''} : {})}
          >
            {renderItem(it, clone ? -1 : real, seen.has(real))}
          </div>
        ))}
      </div>
    );
  } else {
    slides = (
      <div className="carousel-stage">
        {items.map((it, i) => {
          const hidden = i !== active;
          return (
            <div
              key={getKey(it, i)}
              className={`carousel-card${hidden ? '' : ' is-active'}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}`}
              aria-hidden={hidden ? 'true' : undefined}
              {...(hidden ? {inert: ''} : {})}
            >
              {renderItem(it, i, seen.has(i))}
            </div>
          );
        })}
      </div>
    );
  }

  const [a, b, c, d] = perView;
  return (
    <section
      ref={root}
      className={`carousel carousel-${variant} ${className}`}
      aria-roledescription="carousel"
      aria-label={label}
      style={{'--pv1': a, '--pv2': b ?? a, '--pv3': c ?? b ?? a, '--pv4': d ?? c ?? b ?? a}}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
    >
      <div
        className="carousel-viewport"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { drag.current = null; }}
        onClickCapture={onClickCapture}
        aria-live={running ? 'off' : 'polite'}
      >
        {slides}
      </div>

      {n > 1 && (
        <div className="carousel-controls">
          <button type="button" className="carousel-btn" onClick={() => go(-1)} aria-label="Previous slide"><Icon name="chevronLeft" size={18}/></button>
          <div className="carousel-dots" role="group" aria-label="Choose slide">
            {items.map((_, i) => (
              <button key={i} type="button" className={`carousel-dot${i === active ? ' is-active' : ''}`}
                aria-label={`Go to slide ${i + 1}`} aria-current={i === active ? 'true' : undefined} onClick={() => goTo(i)}><span/></button>
            ))}
          </div>
          <button type="button" className="carousel-btn" onClick={() => go(1)} aria-label="Next slide"><Icon name="chevronRight" size={18}/></button>
          {!reduced && autoplay && (
            <button type="button" className="carousel-btn carousel-play" onClick={() => setPlaying(p => !p)}
              aria-label={playing ? 'Pause automatic sliding' : 'Play automatic sliding'}>
              <Icon name={playing ? 'pause' : 'play'} size={14}/>
            </button>
          )}
        </div>
      )}
    </section>
  );
}
