/*
 * Statistics cards with a count-up when the section scrolls into view.
 * Every number is derived from the data files — nothing is typed in by hand.
 * The Google rating appears only once `googleRating` is set in src/config/site.js.
 */
import {useEffect, useRef} from 'react';
import {googleRating, links} from '../config/site';
import {courses} from '../data/courses';
import {branches} from '../data/branches';
import {prefersReducedMotion} from '../utils/motion';
import {Tape, Scissors} from './Ornaments';
import Icon from './Icon';

const DURATION = 1400; // ms

function buildStats() {
  const stats = [
    {value: courses.length, label: 'Total Courses', icon: 'dress'},
    {value: courses.filter(c => c.group === 'core').length, label: 'Core Courses', icon: 'scissors'},
    {value: courses.filter(c => c.group === 'creative').length, label: 'Creative Courses', icon: 'palette'},
    {value: Object.keys(branches).length, label: 'Branches', icon: 'store'}
  ];
  const verified = Number.isFinite(googleRating) && googleRating >= 1 && googleRating <= 5;
  if (verified) stats.push({value: googleRating, label: 'Google Rating', rating: true, icon: 'sparkle'});
  return stats;
}

const stats = buildStats();

export default function StatsCounter({variant = 'band'}) {
  const root = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return undefined;
    const nodes = [...root.current.querySelectorAll('[data-count]')];
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = now => {
        const p = Math.min(1, (now - start) / DURATION);
        const eased = 1 - (1 - p) ** 3;
        nodes.forEach(node => {
          const target = Number(node.dataset.count);
          node.textContent = node.dataset.decimal === 'true' ? (target * eased).toFixed(1) : String(Math.round(target * eased));
        });
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, {threshold: 0.4});
    observer.observe(root.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  return (
    <section className={`classic-stats stats-${variant}`} ref={root} aria-label="Institute statistics" data-inview>
      {variant === 'arch' && <Tape className="stats-deco stats-tape"/>}
      {variant === 'arch' && <Scissors className="stats-deco stats-scissors"/>}
      <div className="container stat-cards" style={{'--stats-columns': stats.length}}>
        {stats.map((s, i) => (
          <div className="stat-card" key={s.label} data-reveal data-delay={i * 110}>
            {variant === 'arch' ? <span className="stat-icon" aria-hidden="true"><Icon name={s.icon} size={30} strokeWidth={1.3}/></span> : <span className="stat-ornament" aria-hidden="true"/>}
            <p className="stat-value">
              {s.value === null
                ? <span aria-hidden="true">—</span>
                : <span data-count={s.value} data-decimal={s.rating ? 'true' : 'false'}>{s.rating ? s.value.toFixed(1) : s.value}</span>}
              {s.rating && <b aria-hidden="true">★</b>}
            </p>
            {s.rating
              ? <a className="stat-label" href={links.maps} target="_blank" rel="noopener noreferrer">{s.label}</a>
              : <p className="stat-label">{s.label}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
