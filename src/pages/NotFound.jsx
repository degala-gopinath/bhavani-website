import {Link} from 'react-router-dom';
import {links} from '../config/site';
import Icon from '../components/Icon';

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container narrow">
        <p className="nf-code" aria-hidden="true">404</p>
        <h1>This page could not be found</h1>
        <p>The link may be old or mistyped. Here are some useful places to go instead:</p>
        <ul className="nf-links">
          <li><Link to="/">Home <Icon name="arrow" size={16}/></Link></li>
          <li><Link to="/courses">All 12 courses <Icon name="arrow" size={16}/></Link></li>
          <li><Link to="/boduppal">Boduppal branch <Icon name="arrow" size={16}/></Link></li>
          <li><Link to="/contact">Contact &amp; admissions <Icon name="arrow" size={16}/></Link></li>
        </ul>
        <a className="btn btn-primary" href={links.call}><Icon name="phone" size={18}/> Call for Admissions</a>
      </div>
    </section>
  );
}
