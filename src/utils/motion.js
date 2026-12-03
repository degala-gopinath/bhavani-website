/*
 * Motion helpers — deliberately calm and light.
 *
 * Scroll reveal: add `data-reveal` to an element and it fades up gently when it enters the screen.
 *   data-delay="80"   optional delay in ms (use small steps, e.g. 0 / 80 / 160, for cards in a row)
 *
 * Content is only hidden when JavaScript is running (html.js), so search engines and visitors
 * without JavaScript always see everything. “Reduce motion” shows everything immediately.
 */
import {useEffect} from 'react';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function useReveal(dependency) {
  useEffect(() => {
    const elements = [...document.querySelectorAll('[data-reveal]:not(.is-in)')];
    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      elements.forEach(el => el.classList.add('is-in'));
      return undefined;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.style.setProperty('--delay', `${el.dataset.delay || 0}ms`);
        el.classList.add('is-in');
        observer.unobserve(el);
      });
    }, {threshold: 0, rootMargin: '0px 0px 100px 0px'});
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [dependency]);
}

/*
 * Pause decorative loops while they are off screen: elements with `data-inview`
 * get the class `in-view` only while visible (CSS keeps their animations paused otherwise).
 */
export function useInViewLoops(dependency) {
  useEffect(() => {
    const elements = [...document.querySelectorAll('[data-inview]')];
    if (!('IntersectionObserver' in window)) {
      elements.forEach(el => el.classList.add('in-view'));
      return undefined;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => e.target.classList.toggle('in-view', e.isIntersecting));
    }, {rootMargin: '100px 0px'});
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [dependency]);
}

/*
 * Magnetic buttons (desktop with a mouse only): every .btn drifts a few pixels toward the pointer.
 * One delegated listener for the whole page — no per-button handlers.
 */
export function useMagneticButtons() {
  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    let active = null;
    let frame = 0;
    const reset = () => { if (active) active.style.transform = ''; active = null; };
    const move = e => {
      const btn = e.target.closest?.('.btn');
      if (btn !== active) reset();
      if (!btn) return;
      active = btn;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18;
        const y = (e.clientY - r.top - r.height / 2) * 0.3;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
    };
    document.addEventListener('pointermove', move, {passive: true});
    document.addEventListener('pointerleave', reset);
    return () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', reset);
      cancelAnimationFrame(frame);
    };
  }, []);
}

/*
 * Scroll progress: a thin gold line at the very top of the screen shows how far down the page
 * the visitor is. One passive listener, throttled to one update per animation frame.
 */
export function useScrollProgress(dependency) {
  useEffect(() => {
    // Write the transform straight onto the bar: a CSS variable on <html> would restyle the
    // whole document on every scroll frame (the main cause of slow scrolling on phones).
    const root = document.documentElement;
    const bar = document.querySelector('.scroll-progress');
    let frame = 0;
    let max = 1;
    const measure = () => { max = Math.max(1, root.scrollHeight - window.innerHeight); };
    const update = () => {
      frame = 0;
      if (bar) bar.style.transform = `scaleX(${Math.min(1, window.scrollY / max).toFixed(4)})`;
    };
    const onResize = () => { measure(); onScroll(); };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const ro = 'ResizeObserver' in window ? new ResizeObserver(onResize) : null;
    ro?.observe(document.body);
    measure(); update();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onResize, {passive: true});
    return () => {
      ro?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(frame);
    };
  }, [dependency]);
}
