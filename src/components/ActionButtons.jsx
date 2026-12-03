/* The same three choices end every page: Call, WhatsApp, or the enquiry form. */
import {Link} from 'react-router-dom';
import {links} from '../config/site';
import Icon from './Icon';

export default function ActionButtons({center = false, enquire = true, light = false, enquireTo = '/contact#enquiry', enquireLabel = 'Enquiry form'}) {
  return (
    <div className={`actions ${center ? 'is-center' : ''}`}>
      <a className="btn btn-primary" href={links.call}><Icon name="phone" size={18}/> Call for Admissions</a>
      <a className="btn btn-whatsapp" href={links.whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={18}/> WhatsApp Us</a>
      {enquire && <Link className={`btn ${light ? 'btn-outline-light' : 'btn-outline'}`} to={enquireTo}>{enquireLabel}</Link>}
    </div>
  );
}
