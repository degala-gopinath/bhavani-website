/*
 * Footer — deep maroon with a slow gold light sweep and faint drifting fashion images.
 * Four aligned columns: brand | quick links | courses | contact + social. Stacks naturally on mobile.
 */
import {Link} from 'react-router-dom';
import {business, contact, links} from '../config/site';
import {branches} from '../data/branches';
import {featuredCourses} from '../data/courses';
import {logo, floatImages} from '../data/assets';
import {navItems} from '../utils/routes';
import FloatingImages from './FloatingImages';
import Icon from './Icon';
import {GoldRule} from './Ornaments';

export default function Footer() {
  const dsn = branches.dilsukhnagar;
  return (
    <footer className="site-footer lx-footer">
      <FloatingImages images={floatImages.slice(1, 4)} path="horizontal"/>
      <div className="container lx-footer-grid">
        <div className="lx-footer-brand">
          <span className="lx-footer-logo"><img src={logo.src} srcSet={logo.srcSet} sizes="200px" width={logo.width} height={logo.height} alt={logo.alt} loading="lazy"/></span>
          <p className="lx-footer-tagline">{business.tagline}</p>
          <p>Practical fashion and tailoring training for women and girls in Hyderabad.</p>
        </div>

        <nav aria-label="Quick links">
          <h2 className="lx-footer-title">Quick Links</h2>
          <ul className="lx-footer-list">
            {navItems.map(i => <li key={i.path}><Link to={i.path}>{i.label}</Link></li>)}
          </ul>
        </nav>

        <nav aria-label="Courses">
          <h2 className="lx-footer-title">Courses</h2>
          <ul className="lx-footer-list">
            {featuredCourses.map(c => <li key={c.slug}><Link to={`/courses#${c.slug}`}>{c.name}</Link></li>)}
          </ul>
        </nav>

        <div>
          <h2 className="lx-footer-title">Get in Touch</h2>
          <ul className="lx-footer-contact">
            <li><Icon name="phone" size={16}/><a href={links.call}>{contact.phoneDisplay}</a></li>
            <li><Icon name="pin" size={16}/><address>{dsn.address.full}<br/>{dsn.hoursShort}</address></li>
            <li><Icon name="pin" size={16}/><address>Boduppal branch — {branches.boduppal.address.full}<br/>{branches.boduppal.hoursShort}</address></li>
          </ul>
          <ul className="lx-social" aria-label="Social">
            <li><a href={links.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${contact.instagramHandle}`}><Icon name="insta" size={18}/></a></li>
            <li><a href={links.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><Icon name="whatsapp" size={18}/></a></li>
            <li><a href={links.maps} target="_blank" rel="noopener noreferrer" aria-label="Google Maps — Dilsukhnagar"><Icon name="pin" size={18}/></a></li>
          </ul>
        </div>
      </div>
      <div className="container">
        <GoldRule className="lx-footer-rule"/>
        <div className="lx-footer-base">
          <p>© 2026 {business.name}. All rights reserved.</p>
          <p><Link to="/contact">Contact &amp; Admissions</Link></p>
        </div>
      </div>
    </footer>
  );
}
