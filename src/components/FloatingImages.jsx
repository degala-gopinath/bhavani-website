/*
 * Decorative fashion images that drift slowly behind a section (hero, courses, footer…).
 * Purely visual: hidden from screen readers, never clickable, lazy-loaded small thumbnails,
 * paused while off screen and switched off for reduced motion (see .float-layer in theme.css).
 *
 *   <FloatingImages images={[a, b, c]} path="diagonal"/>     path: "diagonal" | "horizontal"
 */
export default function FloatingImages({images, path = 'diagonal'}) {
  return (
    <div className={`float-layer float-${path}`} aria-hidden="true" data-inview>
      {images.filter(Boolean).map((img, i) => (
        <img key={img.id} className="float-item" style={{'--n': i}} src={img.srcSet ? img.srcSet.split(' ')[0] : img.src}
          width="400" height="500" alt="" loading="lazy" decoding="async"/>
      ))}
    </div>
  );
}
