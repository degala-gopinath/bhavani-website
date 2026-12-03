/*
 * Course card.
 *  variant="feature" — compact card for the Home page (image/icon, name, short detail, enquire link)
 *  variant="arch"    — Home page: arched image card with a large outlined number
 *  variant="full"    — Courses page: H2 with the exact course name + all fields from the brief
 */
import {Link} from 'react-router-dom';
import Picture from './Picture';
import Icon from './Icon';

const enquireLink = course => `/contact?course=${course.slug}#enquiry`;

function Media({course, sizes}) {
  return (
    <div className={`course-media${course.image ? '' : ' is-icon'}`}>
      {course.image
        ? <Picture image={course.image} sizes={sizes}/>
        : (
          <div className="course-icon-wrap" aria-hidden="true">
            <span className="course-icon"><Icon name={course.icon} size={56} strokeWidth={1.1}/></span>
            <span className="course-icon-name">{course.name}</span>
          </div>
        )}
    </div>
  );
}

function FeatureCard({course, index}) {
  return (
    <div className="feature-cell" data-reveal data-delay={(index % 3) * 80}>
      <article className="course-feature">
        <Media course={course} sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"/>
        <div className="course-feature-body">
          <span className="course-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <h3>{course.name}</h3>
          <p>{course.detail}</p>
          <Link className="text-link" to={enquireLink(course)} aria-label={`Enquire about ${course.name}`}>
            Enquire <Icon name="arrow" size={16}/>
          </Link>
        </div>
      </article>
    </div>
  );
}

/* Home page: arched image top with a gold hairline and a large outlined number over its lower edge. */
function ArchCard({course, index}) {
  return (
    <article className="arch-card" data-reveal data-delay={(index % 3) * 100}>
      <Link className="arch-card-media" to={`/contact?course=${course.slug}#enquiry`} aria-label={`Enquire about ${course.name}`}>
        <Media course={course} sizes="(min-width: 1024px) 340px, (min-width: 640px) 44vw, 90vw"/>
      </Link>
      <div className="arch-card-body">
        <span className="arch-card-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <h3>{course.name}</h3>
        <p>{course.detail}</p>
        <Link className="text-link" to={`/contact?course=${course.slug}#enquiry`}>Enquire <Icon name="arrow" size={16}/></Link>
      </div>
    </article>
  );
}

export default function CourseCard({course, variant = 'full', index}) {
  if (variant === 'arch') return <ArchCard course={course} index={index}/>;
  if (variant === 'feature') return <FeatureCard course={course} index={index}/>;

  return (
    <article className="course-card" id={course.slug} data-reveal data-delay={(index % 2) * 80}>
      <Media course={course} sizes="(min-width: 1024px) 240px, (min-width: 640px) 40vw, 92vw"/>
      <div className="course-body">
        <h2>{course.name}</h2>
        <dl className="course-facts">
          <div><dt>What you learn</dt><dd>{course.detail}</dd></div>
          <div><dt>Who it is for</dt><dd>{course.audience}</dd></div>
        </dl>
        <Link className="btn btn-primary btn-sm" to={enquireLink(course)} aria-label={`Enquire Now about ${course.name}`}>Enquire Now</Link>
      </div>
    </article>
  );
}
