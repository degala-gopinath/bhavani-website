/* Sticky bottom bar on phones: Call | WhatsApp | Enquire (brief, section 8). Hidden on large screens. */
import {Link} from 'react-router-dom';
import {links} from '../config/site';
import Icon from './Icon';

export default function MobileActionBar() {
  return (
    <nav className="mobile-bar" aria-label="Quick contact">
      <a href={links.call}><Icon name="phone" size={20}/><span>Call</span></a>
      <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="is-wa"><Icon name="whatsapp" size={20}/><span>WhatsApp</span></a>
      <Link to="/contact#enquiry"><Icon name="mail" size={20}/><span>Enquire</span></Link>
    </nav>
  );
}
