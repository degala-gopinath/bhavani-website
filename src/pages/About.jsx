import {Link} from 'react-router-dom';
import {classroomSlides, posters, photos} from '../data/assets';
import {Silk} from '../components/Ornaments';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import ImageCarousel from '../components/ImageCarousel';
import Picture from '../components/Picture';
import CtaBand from '../components/CtaBand';
import Icon from '../components/Icon';

const steps = [
  {icon: 'scissors', title: 'Learn by doing', text: 'Practical, hands-on classes — you stitch and design in class, not only theory.'},
  {icon: 'award', title: 'Get your certificate', text: 'Certificate provided on course completion.'},
  {icon: 'store', title: 'Start earning', text: 'Take orders from home, or start your own boutique.'}
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About / Why Bhavani"
        title="Practical fashion & tailoring training for women in Hyderabad"
        intro="Bhavani Fashion Designing Institute teaches women and girls to stitch and design — with the goal of earning from home or starting their own boutique."
      />

      <section className="section">
        <div className="container story-grid">
          <div className="story-copy" data-reveal>
            <p className="eyebrow">Our purpose</p>
            <h2>Dream It. Design It. Wear It!</h2>
            <p>At Bhavani, classes are practical and hands-on. You learn stitching and designing by doing it yourself in class — cutting, stitching, embroidery and finishing — not only by listening to theory.</p>
            <p>Training is aimed at a real outcome: taking orders, earning from home, or starting your own boutique. A certificate is provided on course completion.</p>
            <p>Classes run at our Dilsukhnagar branch near the Metro Station and at our Boduppal branch — both open Monday to Friday, 10 am – 5 pm.</p>
            <p className="story-links">
              <Link className="text-link" to="/courses">Explore the 12 courses <Icon name="arrow" size={16}/></Link>
              <Link className="text-link" to="/boduppal">Boduppal branch <Icon name="arrow" size={16}/></Link>
            </p>
          </div>
          <div className="collage" data-reveal data-delay="80">
            <Silk className="collage-silk"/>
            <div className="collage-arch"><Picture image={posters.boutique} sizes="(min-width: 1024px) 300px, 56vw"/></div>
            <div className="collage-polaroid"><Picture image={photos.team} fit="cover" sizes="(min-width: 1024px) 300px, 50vw"/></div>
            <div className="collage-circle"><Picture image={photos.measure} fit="cover" sizes="160px"/></div>
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="journey-title">
        <div className="container">
          <SectionHeading id="journey-title" eyebrow="How it works" title="From your first class to your own boutique"/>
          <ol className="journey">
            {steps.map((s, i) => (
              <li key={s.title} data-reveal data-delay={i * 80}>
                <span className="journey-icon"><Icon name={s.icon} size={28}/></span>
                <span className="journey-step">Step {i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="classroom-title">
        <div className="container narrow">
          <SectionHeading id="classroom-title" eyebrow="Inside the classroom" title="Learning together at Bhavani" subtitle="Real moments from our classes and our team."/>
          <div className="fade-wrap" data-reveal>
            <ImageCarousel label="Classroom and team photos" items={classroomSlides} variant="fade" interval={5000}/>
          </div>
        </div>
      </section>

      <CtaBand/>
    </>
  );
}
