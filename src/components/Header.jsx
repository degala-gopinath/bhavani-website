import {useEffect, useState} from 'react';
import {Link, NavLink, useLocation} from 'react-router-dom';
import {links, contact} from '../config/site';
import {logo} from '../data/assets';
import {navItems} from '../utils/routes';
import Icon from './Icon';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const {pathname} = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu with Escape and stop the page scrolling behind it.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = e => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.documentElement.classList.add('menu-open');
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('menu-open');
    };
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="Bhavani Fashion Designing Institute — home">
          <img src={logo.src} srcSet={logo.srcSet} sizes="(min-width: 1024px) 220px, 170px" width={logo.width} height={logo.height} alt={logo.alt}/>
        </Link>

        <nav id="main-nav" aria-label="Main" className={`main-nav ${open ? 'is-open' : ''}`}>
          <ul>
            {navItems.map((item, i) => (
              <li key={item.path} style={{'--i': i}}>
                <NavLink to={item.path} end={item.path === '/'} className={({isActive}) => `nav-link ${isActive ? 'is-active' : ''}`}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="nav-mobile-extra">
            <a className="btn btn-primary" href={links.call}><Icon name="phone" size={18}/> {contact.phoneDisplay}</a>
            <a className="nav-insta" href={links.instagram} target="_blank" rel="noopener noreferrer"><Icon name="insta" size={18}/> {contact.instagramHandle}</a>
          </div>
        </nav>

        <div className="header-actions">
          <Link className="btn btn-gold btn-sm header-enquire" to="/contact#enquiry">Enquire Now</Link>
          <a className="header-icon" href={links.call} aria-label={`Call ${contact.phoneDisplay}`}><Icon name="phone" size={22}/></a>
          <span className="header-divider" aria-hidden="true"/>
          <a className="header-icon is-wa" href={links.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us"><Icon name="whatsapp" size={22}/></a>
          <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(v => !v)}>
            <span className={`burger ${open ? 'is-x' : ''}`} aria-hidden="true"><i/><i/><i/></span>
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>
      {open && <button type="button" className="nav-backdrop" aria-label="Close menu" tabIndex={-1} onClick={() => setOpen(false)}/>}
    </header>
  );
}
