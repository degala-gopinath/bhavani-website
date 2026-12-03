/*
 * Inner-page banner: soft pink silk band with line-art fashion sketches and gold leaf flourishes
 * (inline SVG — no extra downloads), centred title with a gold ornament.
 */
import {Link, useLocation} from 'react-router-dom';
import {pageMeta} from '../utils/head';
import {Sketch, Leaf, Silk} from './Ornaments';

export default function PageHero({title, intro, telugu, eyebrow, children}) {
  const {pathname} = useLocation();
  return (
    <section className="page-hero design-banner" data-inview>
      <Silk className="banner-silk"/>
      <Sketch className="banner-sketch left"/>
      <Sketch className="banner-sketch right"/>
      <Leaf className="banner-leaf"/>
      <div className="container page-hero-inner">
        <nav aria-label="Breadcrumb" className="breadcrumb intro">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li aria-current="page">{pageMeta(pathname).crumb}</li>
          </ol>
        </nav>
        {eyebrow && <p className="eyebrow banner-eyebrow intro">{eyebrow}</p>}
        <h1 className="intro" style={{'--delay': '60ms'}}>{title}</h1>
        <span className="banner-ornament intro" aria-hidden="true" style={{'--delay': '100ms'}}/>
        {telugu && <p className="telugu intro" lang="te-Latn" style={{'--delay': '120ms'}}>{telugu}</p>}
        {intro && <p className="page-intro intro" style={{'--delay': '160ms'}}>{intro}</p>}
        {children && <div className="page-hero-extra intro" style={{'--delay': '220ms'}}>{children}</div>}
      </div>
    </section>
  );
}
