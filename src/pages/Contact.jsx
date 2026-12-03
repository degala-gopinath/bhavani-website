import {contact, links} from '../config/site';
import {branches} from '../data/branches';
import PageHero from '../components/PageHero';
import EnquiryForm from '../components/EnquiryForm';
import Icon from '../components/Icon';

export default function Contact() {
  const {dilsukhnagar: dsn, boduppal: bdp} = branches;
  return (
    <>
      <PageHero
        eyebrow="Admissions open"
        title="Contact & admissions"
        intro={`Call or WhatsApp ${contact.phoneDisplay}, or send the enquiry form — we will call you back.`}
      >
        <div className="actions">
          <a className="btn btn-primary" href={links.call}><Icon name="phone" size={18}/> Call {contact.phoneDisplay}</a>
          <a className="btn btn-whatsapp" href={links.whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={18}/> WhatsApp Us</a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container contact-grid">
          <div data-reveal><EnquiryForm/></div>

          <aside className="contact-details" aria-label="Contact details">
            <div className="detail-card" data-reveal>
              <h2>Dilsukhnagar</h2>
              <address>
                <p><Icon name="pin" size={18}/> <span>{dsn.address.full}</span></p>
                <p><Icon name="clock" size={18}/> <span>{dsn.hours}</span></p>
              </address>
              <a className="btn btn-outline btn-sm" href={links.maps} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={16}/> Open in Google Maps</a>
            </div>

            <div className="detail-card" data-reveal data-delay="80">
              <h2>Boduppal</h2>
              <address>
                <p><Icon name="pin" size={18}/> <span>{bdp.address.full}</span></p>
                <p><Icon name="clock" size={18}/> <span>{bdp.hours}</span></p>
              </address>
            </div>

            <div className="detail-card" data-reveal data-delay="160">
              <h2>Phone, WhatsApp &amp; Instagram</h2>
              <ul className="detail-links">
                <li><a href={links.call}><Icon name="phone" size={18}/> {contact.phoneDisplay}</a></li>
                <li><a href={links.whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={18}/> WhatsApp — “{contact.whatsappMessage}”</a></li>
                <li><a href={links.instagram} target="_blank" rel="noopener noreferrer"><Icon name="insta" size={18}/> {contact.instagramHandle}</a></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
