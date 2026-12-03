import {Link} from 'react-router-dom';
import {branches} from '../data/branches';
import {carouselImages, designSlides} from '../data/assets';
import PageHero from '../components/PageHero';
import ActionButtons from '../components/ActionButtons';
import EnquiryForm from '../components/EnquiryForm';
import Picture from '../components/Picture';
import Icon from '../components/Icon';
import ImageCarousel from '../components/ImageCarousel';
import SectionHeading from '../components/SectionHeading';

export default function Boduppal() {
  const b = branches.boduppal;
  return (
    <>
      <PageHero
        eyebrow="Boduppal branch · Admissions open"
        title="Bhavani Fashion Designing — Now in Boduppal"
        telugu="Boduppal lo kuda Bhavani Fashion Designing — ippudu open!"
      />

      <section className="section boduppal-launch">
        <div className="container launch-grid">
          <div className="launch-copy intro" style={{'--delay': '300ms'}}>
            <p className="launch-label">Boduppal branch</p>
            <p className="launch-date">Now Open</p>
            <p className="launch-open"><span className="badge">Admissions Open</span></p>

            <dl className="info-list">
              <div>
                <dt><Icon name="pin" size={18}/> Location</dt>
                <dd>{b.address.full}</dd>
              </div>
              <div>
                <dt><Icon name="clock" size={18}/> Hours</dt>
                <dd>{b.hours}</dd>
              </div>
              <div>
                <dt><Icon name="scissors" size={18}/> Courses at Boduppal</dt>
                <dd>
                  Call or WhatsApp us to choose the right course for you.{' '}
                  <Link className="text-link" to="/courses">See all 12 courses <Icon name="arrow" size={16}/></Link>
                </dd>
              </div>
            </dl>

            <ActionButtons enquireTo="#boduppal-enquiry" enquireLabel="Enquiry form"/>
          </div>

          <div className="mirror intro-image">
            <span className="mirror-ornament top" aria-hidden="true"/>
            <div className="mirror-glass">
              <Picture image={carouselImages.insideClassroom} priority sizes="(min-width: 1024px) 380px, 80vw"/>
            </div>
            <span className="mirror-ornament bottom" aria-hidden="true"/>
            <p className="ribbon"><span>Now Open</span></p>
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="designs-title">
        <div className="container">
          <SectionHeading id="designs-title" eyebrow="Designed at Bhavani" title="Dresses & designs from our institute" subtitle="A glimpse of the work created at Bhavani Fashion Designing Institute."/>
          <div data-reveal>
            <ImageCarousel label="Designs from Bhavani" items={designSlides} perView={[1.2, 2.3, 3, 4]}/>
          </div>
          <p className="center-link"><Link className="btn btn-outline" to="/gallery">View Gallery <Icon name="arrow" size={18}/></Link></p>
        </div>
      </section>

      <section className="section" aria-labelledby="boduppal-enquiry-title">
        <div className="container narrow">
          <EnquiryForm id="boduppal-enquiry" defaultBranch="Boduppal" title="Enquire for the Boduppal branch"/>
        </div>
      </section>
    </>
  );
}
