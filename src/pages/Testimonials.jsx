/*
 * Testimonials — genuine student video testimonials only (src/data/testimonials.js).
 * Videos are shown on their own: no names, branch details or descriptions.
 */
import {videoTestimonials} from '../data/testimonials';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import VideoTestimonials from '../components/VideoTestimonials';

export default function Testimonials() {
  return (
    <>
      <PageHero title="Student testimonials"/>
      <section className="section" aria-label="Student video testimonials">
        <div className="container">
          <VideoTestimonials items={videoTestimonials}/>
        </div>
      </section>
      <CtaBand/>
    </>
  );
}
