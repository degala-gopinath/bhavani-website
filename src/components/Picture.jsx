/*
 * Responsive image from the asset registry (src/data/assets.js).
 * - width/height are always set → no layout shift (CLS)
 * - lazy-loaded by default; pass priority for the main hero image (LCP)
 * - fit="contain" for posters with text (nothing cropped), "cover" for photos/decoration
 */

export default function Picture({image, sizes = '(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 92vw', priority = false, fit = 'contain', className = ''}) {
  if (!image) return null;
  return (
    <img
      className={`picture fit-${fit} ${className}`}
      src={image.src}
      srcSet={image.srcSet}
      sizes={image.srcSet ? sizes : undefined}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchpriority={priority ? 'high' : undefined}
    />
  );
}
