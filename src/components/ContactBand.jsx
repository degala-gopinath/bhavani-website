/*
 * Final call-to-action: deep maroon band with the large phone number on the left and the
 * cream enquiry form (offset gold frame) on the right. Used on the Home page.
 */
import {contact, links} from '../config/site';
import EnquiryForm from './EnquiryForm';
import Icon from './Icon';

export default function ContactBand({branch, formId = 'home-enquiry', title = 'Admissions Open – DM / Call Now'}) {
  return (
    <section className="lx-contact" aria-labelledby={`${formId}-band-title`}>
      <div className="container lx-contact-grid">
        <div className="lx-contact-copy" data-reveal>
          <h2 id={`${formId}-band-title`}>{title}</h2>
          <p>Call, WhatsApp, or send the enquiry form with your course and branch — we will call you back.</p>
          <a className="lx-phone" href={links.call}><span className="lx-phone-icon"><Icon name="phone" size={22}/></span>{contact.phoneDisplay}</a>
          <ul className="lx-contact-links">
            <li><a href={links.whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={18}/> WhatsApp Us</a></li>
            <li><a href={links.instagram} target="_blank" rel="noopener noreferrer"><Icon name="insta" size={18}/> {contact.instagramHandle}</a></li>
          </ul>
        </div>
        <div className="lx-form-frame" data-reveal data-delay="100">
          <EnquiryForm id={formId} defaultBranch={branch} title="We’d love to hear from you"/>
        </div>
      </div>
    </section>
  );
}
