import {useState} from 'react';
import {approvals} from '../config/site';
import {gallery, galleryCategories, showcaseSlides} from '../data/assets';
import {approvedCarousels} from '../data/carousels';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import ImageGrid from '../components/ImageGrid';
import ImageCarousel from '../components/ImageCarousel';
import CtaBand from '../components/CtaBand';

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const categories = galleryCategories.filter(c => c.id === 'all' || gallery.some(i => i.category === c.id));
  const items = filter === 'all' ? gallery : gallery.filter(i => i.category === filter);
  // Sequenced carousels appear only after Surya approves their grouping and slide order.
  const liveCarousels = approvals.carousels ? approvedCarousels : [];

  return (
    <>
      <PageHero
        eyebrow="Student Work / Gallery"
        title="Designs, embroidery & classroom moments"
        intro="Dress and frock designs, Aari & Maggam embroidery, blouse ideas and photos from inside the Bhavani classroom in Hyderabad."
      />

      {/* Featured lookbook */}
      <section className="section section-tint" aria-labelledby="featured-title">
        <div className="container">
          <SectionHeading id="featured-title" eyebrow="Featured" title="The Bhavani lookbook"/>
          <div data-reveal><ImageCarousel label="Featured designs" items={showcaseSlides} perView={[1.2, 2.3, 3, 4]}/></div>
        </div>
      </section>

      {/* Approved sequenced carousels (none yet) */}
      {liveCarousels.map(c => (
        <section key={c.id} className="section section-tint" aria-label={c.title}>
          <div className="container">
            <SectionHeading eyebrow="Carousel" title={c.title}/>
            <ImageCarousel label={c.title} items={c.slides} perView={[1.2, 2.3, 3, 4]}/>
          </div>
        </section>
      ))}

      {/* Full gallery with filters + lightbox */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHeading id="gallery-title" eyebrow="Browse" title="Full gallery" subtitle="Filter by type and tap any image to view it larger."/>
          <div className="filter-bar" role="group" aria-label="Filter gallery">
            {categories.map(c => (
              <button key={c.id} type="button" className={`chip ${filter === c.id ? 'is-active' : ''}`} style={{'--k': categories.indexOf(c)}} aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
                {c.label}
                <span className="chip-count">{c.id === 'all' ? gallery.length : gallery.filter(i => i.category === c.id).length}</span>
              </button>
            ))}
          </div>
          <p className="filter-status" aria-live="polite">{items.length} images</p>
          <ImageGrid key={filter} items={items} columns="uniform"/>
        </div>
      </section>

      <CtaBand/>
    </>
  );
}
