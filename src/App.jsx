/*
 * App shell: header, routes, footer and the sticky mobile contact bar.
 * Pages live in src/pages/, shared pieces in src/components/.
 */
import {useEffect, useRef} from 'react';
import {Routes, Route, useLocation} from 'react-router-dom';
import {isEnabled} from './utils/routes';
import {applyHead} from './utils/head';
import {useReveal, useInViewLoops, useMagneticButtons, useScrollProgress, prefersReducedMotion} from './utils/motion';
import Header from './components/Header';
import Footer from './components/Footer';
import MobileActionBar from './components/MobileActionBar';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Boduppal from './pages/Boduppal';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

const routes = [
  ['/', Home],
  ['/courses', Courses],
  ['/boduppal', Boduppal],
  ['/gallery', Gallery],
  ['/about', About],
  ['/testimonials', Testimonials],
  ['/contact', Contact]
].filter(([path]) => isEnabled(path));

/* Scroll to the top on page change, or smoothly to #section when the link has a hash. */
function useScrollManagement(pathname, hash) {
  const lastPath = useRef(pathname);
  useEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        // Same page → glide; new page → wait one frame for layout, then glide.
        const go = () => el.scrollIntoView({behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start'});
        if (samePage) go(); else requestAnimationFrame(go);
        return;
      }
    }
    window.scrollTo({top: 0, left: 0, behavior: 'instant'});
  }, [pathname, hash]);
}

export default function App() {
  const {pathname, hash} = useLocation();
  const known = routes.some(([path]) => path === pathname);

  useReveal(pathname);
  useInViewLoops(pathname);
  useMagneticButtons();
  useScrollProgress(pathname);

  // Cinematic page transition only after the first navigation (first load stays instant for speed).
  const firstPath = useRef(pathname);
  useEffect(() => {
    if (pathname !== firstPath.current) document.documentElement.classList.add('navigated');
  }, [pathname]);
  useScrollManagement(pathname, hash);
  useEffect(() => { applyHead(known ? pathname : '*'); }, [pathname, known]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true"/>
      <Header/>
      <main id="main" tabIndex={-1} key={pathname} className="page" data-page={known ? (pathname.slice(1) || 'home') : 'notfound'}>
        <Routes>
          {routes.map(([path, Page]) => <Route key={path} path={path} element={<Page/>}/>)}
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </main>
      <Footer/>
      <MobileActionBar/>
    </>
  );
}
