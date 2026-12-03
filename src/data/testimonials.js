/*
 * TESTIMONIALS — genuine student video testimonials only.
 * Shown as videos alone: no names, branch details or descriptions.
 *
 * To add a video:
 *   1. Compress it to 720×1280 H.264 MP4 (web-optimised, “faststart”) → public/videos/testimonials/
 *   2. Save a still frame as WebP (720×1280 and 400×712) → public/images/testimonials/
 *   3. Add one entry below.
 */
const v = n => ({
  id: `student-testimonial-${n}`,
  src: `/videos/testimonials/student-testimonial-${n}.mp4`,
  poster: `/images/testimonials/student-testimonial-${n}-poster.webp`,
  posterSrcSet: `/images/testimonials/student-testimonial-${n}-poster-400.webp 400w, /images/testimonials/student-testimonial-${n}-poster.webp 720w`,
  width: 720,
  height: 1280
});

export const videoTestimonials = [v(1), v(2), v(3)];
