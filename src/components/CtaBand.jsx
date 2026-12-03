/* Final call-to-action band used at the end of every page (brief: “one action per page”). */
import {contact, links} from '../config/site';
import ActionButtons from './ActionButtons';
import Icon from './Icon';
import {Ornament} from './Decor';

export default function CtaBand({title = 'Admissions Open – DM / Call Now', text = 'Dilsukhnagar & Boduppal, Hyderabad. Call, WhatsApp, or send an enquiry — we will call you back.'}) {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-card" data-reveal>
          <p className="eyebrow eyebrow-light">Admissions</p>
          <h2 id="cta-title">{title}</h2>
          <Ornament/>
          <p className="cta-text">{text}</p>
          <ActionButtons center light/>
          <a className="cta-insta" href={links.instagram} target="_blank" rel="noopener noreferrer">
            <Icon name="insta" size={18}/> DM us on Instagram {contact.instagramHandle}
          </a>
        </div>
      </div>
    </section>
  );
}
