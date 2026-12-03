/* The two branches — Dilsukhnagar and Boduppal, both open with the same working hours. */
import {Link} from 'react-router-dom';
import {links} from '../config/site';
import {branches} from '../data/branches';
import Icon from './Icon';

export default function BranchCards({headingLevel = 3}) {
  const H = `h${headingLevel}`;
  const {dilsukhnagar: dsn, boduppal: bdp} = branches;
  return (
    <div className="branch-grid">
      <article className="branch-card" data-reveal>
        <p className="branch-label">Main branch</p>
        <H>{dsn.name}</H>
        <address>
          <p><Icon name="pin" size={18}/> <span>{dsn.address.full}</span></p>
          <p><Icon name="clock" size={18}/> <span>{dsn.hoursShort}</span></p>
        </address>
        <div className="branch-actions">
          <a className="btn btn-outline btn-sm" href={links.maps} target="_blank" rel="noopener noreferrer">Get directions</a>
          <Link className="text-link" to="/contact?branch=Dilsukhnagar#enquiry">Enquire <Icon name="arrow" size={16}/></Link>
        </div>
      </article>

      <article className="branch-card is-new" data-reveal data-delay="80">
        <p className="branch-label">Branch</p>
        <H>{bdp.name}</H>
        <address>
          <p><Icon name="pin" size={18}/> <span>{bdp.address.full}</span></p>
          <p><Icon name="clock" size={18}/> <span>{bdp.hoursShort}</span></p>
        </address>
        <div className="branch-actions">
          <Link className="btn btn-outline btn-sm" to="/boduppal">Boduppal branch details</Link>
          <Link className="text-link" to="/contact?branch=Boduppal#enquiry">Enquire <Icon name="arrow" size={16}/></Link>
        </div>
      </article>
    </div>
  );
}
