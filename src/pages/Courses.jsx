import {courses, courseGroups} from '../data/courses';
import PageHero from '../components/PageHero';
import CourseCard from '../components/CourseCard';
import CtaBand from '../components/CtaBand';
import ImageCarousel from '../components/ImageCarousel';
import SectionHeading from '../components/SectionHeading';

const posterCourses = courses.filter(c => c.image);

export default function Courses() {
  return (
    <>
      <PageHero
        eyebrow="12 courses · Core & Creative"
        title="Fashion designing, tailoring & creative courses in Hyderabad"
        intro="Practical, hands-on classes at Dilsukhnagar — and now at Boduppal. Certificate provided on course completion."
      >
        <nav className="jump-links" aria-label="Course groups">
          {courseGroups.map(g => <a key={g.id} href={`#${g.id}`}>{g.title} ({courses.filter(c => c.group === g.id).length})</a>)}
        </nav>
      </PageHero>

      {/* Course posters — each slide jumps to that course below */}
      <section className="section section-tint course-poster-band" aria-labelledby="poster-title">
        <div className="container">
          <SectionHeading id="poster-title" eyebrow="Course posters" title="Find your course" subtitle="Tap a poster to jump to the course details."/>
          <div data-reveal>
            <ImageCarousel
              label="Course posters"
              items={posterCourses.map(c => ({...c.image, caption: c.name, slug: c.slug}))}
              perView={[1.2, 2.3, 3, 4]}
              link={item => `/courses#${item.slug}`}
            />
          </div>
        </div>
      </section>

      {courseGroups.map((group, gi) => (
        <section key={group.id} id={group.id} className={`section ${gi % 2 ? 'section-tint' : ''}`} aria-label={group.title}>
          <div className="container">
            <header className="group-header" data-reveal>
              <p className="eyebrow">{String(gi + 1).padStart(2, '0')} — {group.id === 'core' ? 'Core' : 'Creative'}</p>
              <p className="group-title">{group.title} <span>({courses.filter(c => c.group === group.id).length})</span></p>
              <p className="section-sub">{group.intro}</p>
            </header>
            <div className="course-grid">
              {courses.filter(c => c.group === group.id).map((course, i) => <CourseCard key={course.slug} course={course} index={i}/>)}
            </div>
          </div>
        </section>
      ))}

      <CtaBand title="Not sure which course is right for you?" text="Call or WhatsApp us — we will help you choose. Admissions open at Dilsukhnagar and Boduppal."/>
    </>
  );
}
