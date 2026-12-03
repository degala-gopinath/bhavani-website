/*
 * Home page — luxury editorial layout (structure inspired by weddingsbyprasuna.com, Bhavani palette).
 * Images: only approved Bhavani assets (src/data/assets.js). Copy: Developer Brief, section 4.
 */
import {Link} from 'react-router-dom';
import {business, contact, links} from '../config/site';
import {courses, featuredCourses} from '../data/courses';
import {heroImages, homePreview, instagramPreview, posters, photos, floatImages} from '../data/assets';
import {videoTestimonials} from '../data/testimonials';
import {showTestimonials} from '../utils/routes';
import EditorialHeading from '../components/EditorialHeading';
import CourseCard from '../components/CourseCard';
import BranchCards from '../components/BranchCards';
import ImageGrid from '../components/ImageGrid';
import ImageCarousel from '../components/ImageCarousel';
import StatsCounter from '../components/StatsCounter';
import FloatingImages from '../components/FloatingImages';
import ContactBand from '../components/ContactBand';
import Picture from '../components/Picture';
import Icon from '../components/Icon';
import {Sketch, Leaf, Silk} from '../components/Ornaments';
import VideoTestimonials from '../components/VideoTestimonials';

const reasons = [
  {icon: 'scissors', title: 'Practical, hands-on classes', text: 'You stitch and design in class, not only theory.'},
  {icon: 'award', title: 'Certificate provided', text: 'Certificate provided on course completion.'},
  {icon: 'store', title: 'A boutique outcome', text: 'Training aimed at earning: take orders, or start your own boutique.'},
  {icon: 'heart', title: 'For women and girls', text: 'Batches at Dilsukhnagar, now also at Boduppal.'}
];

const instagramSlides = [...instagramPreview, posters.blockPrinting, posters.frockStitching];

function Hero() {
  const [main, second] = heroImages;
  const [first, middle, last] = business.tagline.split(/(?<=[.!]) /); // "Dream It." / "Design It." / "Wear It!"
  return (
    <section className="lx-hero" aria-labelledby="hero-title" data-inview>
      <FloatingImages images={floatImages.slice(0, 3)} path="diagonal"/>
      <Sketch className="lx-hero-sketch"/>
      <Leaf className="lx-hero-leaf"/>
      <div className="container lx-hero-grid">
        <div className="lx-hero-copy">
          <p className="lx-kicker intro"><span>01</span> — Admissions Open</p>
          <h1 id="hero-title" className="lx-title">
            <span className="lx-line">{first}</span>
            <span className="lx-line">{middle}</span>
            <span className="lx-line lx-script">{last}</span>
          </h1>
          <p className="lx-lead intro" style={{'--delay': '300ms'}}>Learn Professional Fashion Designing and Stitching in Hyderabad — practical, hands-on training to start your own boutique.</p>
          <p className="lx-telugu intro" lang="te-Latn" style={{'--delay': '360ms'}}>Stitching Nerchukondi. Designing Nerchukondi. Mee Boutique Start Cheyyandi.</p>
          <div className="lx-actions intro" style={{'--delay': '420ms'}}>
            <Link className="btn btn-primary" to="/courses">Explore Courses <Icon name="arrow" size={17}/></Link>
            <a className="btn btn-outline" href={links.call}><Icon name="phone" size={16}/> Call</a>
            <a className="btn btn-whatsapp" href={links.whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={16}/> WhatsApp</a>
          </div>
          <p className="lx-note intro" style={{'--delay': '480ms'}}><Icon name="pin" size={15}/> Admissions Open — Dilsukhnagar &amp; Boduppal, Hyderabad</p>
        </div>

        <div className="lx-hero-art intro-image">
          <span className="lx-arch-outline" aria-hidden="true"/>
          <div className="lx-arch">
            <Picture image={main} priority sizes="(min-width: 1024px) 400px, 74vw"/>
          </div>
          <div className="lx-arch-small" aria-hidden="true">
            <Picture image={{...second, alt: ''}} sizes="180px"/>
          </div>
          <span className="lx-seal" aria-hidden="true"><span>Certificate</span><span>Provided</span></span>
        </div>
      </div>
    </section>
  );
}

function IntroCard() {
  return (
    <div className="container lx-intro-wrap">
      <div className="lx-intro" data-reveal>
        <p className="lx-intro-title">Fashion &amp; Tailoring Training for Women and Girls</p>
        <p className="lx-intro-text">Practical classes, a certificate on completion, and skills to start your own boutique.</p>
        <p className="lx-intro-stat"><strong>{courses.length}</strong><span>Courses · Core &amp; Creative</span></p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero/>
      <IntroCard/>

      {/* 02 — Courses (staggered arched cards) */}
      <section className="section lx-courses" aria-labelledby="learn-title">
        <div className="container">
          <EditorialHeading
            id="learn-title"
            num="02"
            label="What You Can Learn"
            lang="te-Latn"
            title="Fashion Designing nunchi Maggam Work varaku —"
            accent="anni okka chota"
            sub="From Fashion Designing to Maggam Work — everything in one place."
          />
          <div className="arch-grid">
            {featuredCourses.map((course, i) => <CourseCard key={course.slug} course={course} variant="arch" index={i}/>)}
          </div>
          <p className="center-link"><Link className="btn btn-primary" to="/courses">See all {courses.length} courses <Icon name="arrow" size={17}/></Link></p>
        </div>
      </section>

      <StatsCounter variant="arch"/>

      {/* 03 — About collage */}
      <section className="section" aria-labelledby="about-title">
        <div className="container lx-about">
          <div className="collage" data-reveal>
            <Silk className="collage-silk"/>
            <div className="collage-arch"><Picture image={posters.boutique} sizes="(min-width: 1024px) 300px, 56vw"/></div>
            <div className="collage-polaroid"><Picture image={photos.classroom} fit="cover" sizes="(min-width: 1024px) 300px, 50vw"/></div>
            <div className="collage-circle"><Picture image={photos.sideBySide} fit="cover" sizes="160px"/></div>
          </div>
          <div className="lx-about-copy">
            <EditorialHeading id="about-title" num="03" label="About Bhavani" title="Practical Training," accent="Real Boutique Skills"/>
            <p data-reveal>Bhavani Fashion Designing Institute offers practical, hands-on fashion and tailoring training for women and girls in Hyderabad. Learn stitching and designing in class — and start your own boutique. Certificate provided.</p>
            <p data-reveal><Link className="btn btn-outline" to="/about">Our Story <Icon name="arrow" size={17}/></Link></p>
          </div>
        </div>
      </section>

      {/* 04 — Why Bhavani (content cards with animated icons) */}
      <section className="section section-tint why-section" aria-labelledby="why-title">
        <div className="container">
          <EditorialHeading id="why-title" num="04" label="The Bhavani Way" title="Why Choose" accent="Bhavani" align="center"/>
          <ul className="why-cards">
            {reasons.map((r, i) => <Reason key={r.title} r={r} i={i}/>)}
          </ul>
        </div>
      </section>

      {/* Boduppal band */}
      <section className="lx-band" aria-labelledby="bdp-band-title">
        <div className="container lx-band-inner" data-reveal>
          <h2 id="bdp-band-title" className="shimmer">Now Open in Boduppal — Admissions Open</h2>
          <Link className="btn btn-gold" to="/boduppal">Boduppal Branch <Icon name="arrow" size={17}/></Link>
        </div>
      </section>

      {/* 05 — Branches */}
      <section className="section" aria-labelledby="branches-title">
        <div className="container">
          <EditorialHeading id="branches-title" num="05" label="Visit Us" title="Two Branches" accent="in Hyderabad" sub="Fashion designing and tailoring classes in Dilsukhnagar — and now in Boduppal."/>
          <BranchCards/>
        </div>
      </section>

      {/* 06 — Student work */}
      <section className="section section-tint" aria-labelledby="work-title">
        <div className="container">
          <EditorialHeading id="work-title" num="06" label="Student Work & Designs" title="Made at" accent="Bhavani" align="center"
            sub="Designs, Aari & Maggam embroidery and dresses created at Bhavani Fashion Designing Institute."/>
          <ImageGrid items={homePreview} columns="uniform"/>
          <p className="center-link"><Link className="btn btn-outline" to="/gallery">View Gallery <Icon name="arrow" size={17}/></Link></p>
        </div>
      </section>

      {showTestimonials() && videoTestimonials.length > 0 && (
        <section className="section" aria-labelledby="home-testimonials-title">
          <div className="container">
            <EditorialHeading id="home-testimonials-title" num="07" label="Student Voices" title="What Our" accent="Students Say"/>
            <VideoTestimonials items={videoTestimonials}/>
          </div>
        </section>
      )}

      {/* Instagram */}
      <section className="section" aria-labelledby="insta-title">
        <div className="container">
          <EditorialHeading id="insta-title" num={showTestimonials() ? '08' : '07'} label="Instagram" title="Follow us" accent={contact.instagramHandle} align="center"
            sub="New posters, designs and admission updates — follow and DM us for course details."/>
          <div data-reveal>
            <ImageCarousel label="Recent Instagram posters" items={instagramSlides} perView={[1.6, 2.6, 4, 5]} captions={false}
              sizes="(min-width: 1024px) 240px, 58vw" link={() => links.instagram} external/>
          </div>
        </div>
      </section>

      <ContactBand/>
    </>
  );
}

function Reason({r, i}) {
  return (
    <li className="why-card" data-reveal data-delay={i * 110} style={{'--n': i}}>
      <span className="why-icon" aria-hidden="true"><Icon name={r.icon} size={26}/></span>
      <h3>{r.title}</h3>
      <p>{r.text}</p>
    </li>
  );
}
