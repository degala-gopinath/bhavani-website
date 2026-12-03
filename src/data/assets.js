/*
 * ASSET REGISTRY — every image used on the website is listed here, once.
 *
 * To add an image:
 *   1. Put the original in assets-source/<folder>/<descriptive-name>.png
 *   2. Run `npm run images` (creates -400, -800 and 1080px WebP files in public/images/)
 *   3. Add one line below with img('<folder>/<descriptive-name>', 'Alt text', {...options})
 *
 * Options:
 *   caption   short caption (taken from the text printed on the poster itself)
 *   category  gallery filter group (see galleryCategories)
 *   course    exact course name — ONLY when the image itself names that course
 *   kind      'poster' (promotional design) | 'design' (design showcase) | 'classroom' (real class photo)
 *             Nothing is labelled “student work” until Bhavani confirms it.
 *
 * Images whose source is 1122×1402 are 4:5 portrait; their optimised sizes are 400/800/1080 px wide.
 */

const BASE = '/images/';

export function img(path, alt, options = {}) {
  const {width = 1080, height = 1350, ...rest} = options;
  return {
    id: path,
    src: `${BASE}${path}-800.webp`,
    srcSet: `${BASE}${path}-400.webp 400w, ${BASE}${path}-800.webp 800w, ${BASE}${path}.webp ${width}w`,
    full: `${BASE}${path}.webp`,
    width,
    height,
    alt,
    kind: 'design',
    ...rest
  };
}

/* ---------- Logo — horizontal monogram (selected by the client team, 2 Dec 2026) ---------- */
export const logo = {
  src: '/images/logo/bhavani-horizontal-logo-monogram.webp',
  srcSet: '/images/logo/bhavani-horizontal-logo-monogram-320.webp 320w, /images/logo/bhavani-horizontal-logo-monogram.webp 640w',
  width: 640,
  height: 174,
  alt: 'Bhavani Fashion Designing Institute'
};

/* ---------- Posters (11) ---------- */
export const posters = {
  fashionDesigning: img('posters/fashion-designing-course', 'AI-generated fashion designing promotional poster with a dress form, sewing machine and fashion sketches', {caption: 'Fashion Designing', category: 'course-posters', course: 'Fashion Designing', kind: 'poster'}),
  brand: img('posters/bhavani-brand-poster', 'Bhavani Fashion Designing logo poster with magenta silk drape and Instagram handle @bhavanifashiondesigning', {caption: 'Bhavani Fashion Designing', category: 'course-posters', kind: 'poster'}),
  blockPrinting: img('posters/block-printing', 'Block Printing course poster — wooden block printing magenta paisley motifs on cream fabric, 5 methods and 10 print styles', {caption: 'Block Printing — 5 methods, 10 print styles', category: 'course-posters', course: 'Block Printing', kind: 'poster'}),
  blouseBacks: img('posters/blouse-back-designs', 'Three magenta saree blouse back designs — U-back, square back and keyhole', {caption: 'Pick your blouse back — U-back, square back, keyhole', category: 'blouse-saree', kind: 'poster'}),
  blouseMaggam: img('posters/blouse-cutting-maggam-work', 'Blouse Cutting & Maggam Work poster — smiling woman holding a magenta blouse with gold Maggam embroidery beside a sewing machine', {caption: 'Blouse Cutting & Maggam Work', category: 'course-posters', course: 'Blouse Cutting & Stitching', kind: 'poster'}),
  boutique: img('posters/boutique-business-training', 'Start Your Own Boutique poster — woman sewing at a boutique table with dress form and garment rack', {caption: 'Start Your Own Boutique', category: 'course-posters', course: 'Boutique Business Training', kind: 'poster'}),
  frockStitching: img('posters/frock-dress-stitching', 'Frock & Dress Stitching poster — pleated magenta frock on a hanger with matching cap', {caption: 'Frock & Dress Stitching — learn to cut and stitch dresses', category: 'course-posters', course: 'Stitching Services', kind: 'poster'}),
  sareeBlouse: img('posters/saree-blouse-combinations', 'One saree, two looks — green silk saree styled with a matching green blouse and a contrast pink blouse', {caption: 'One saree, two looks', category: 'blouse-saree', kind: 'poster'}),
  sareeColour: img('posters/saree-colour-comparison', 'Which colour would you wear — magenta and peacock teal silk with gold borders', {caption: 'Which colour would you wear? Magenta or peacock teal', category: 'blouse-saree', kind: 'poster'}),
  tailoring: img('posters/tailoring-master-cutting', 'Tailoring & Master Cutting poster — hands cutting a marked magenta blouse pattern with tailoring scissors and measuring tape', {caption: 'Tailoring & Master Cutting — Measure. Mark. Cut.', category: 'course-posters', course: 'Tailoring & Master Cutting', kind: 'poster'}),
  tieDye: img('posters/tie-and-dye', 'Tie & Dye poster — hands opening a magenta and white spiral tie-dye fabric', {caption: 'Tie & Dye — tie the fabric, reveal the pattern', category: 'course-posters', course: 'Tie & Dye', kind: 'poster'})
};

/* ---------- Design posters (29) — “Designed at Bhavani Fashion Designing Institute” ---------- */
const d = (name, alt, caption, category = 'dresses', extra = {}) =>
  img(`design-posters/${name}`, alt, {caption, category, kind: 'design', ...extra});

export const designPosters = [
  d('berry-magenta-ruffle-frock', 'Berry magenta ruffled tulle frock with gold waist belt on a hanger', 'Berry bright'),
  d('black-white-polka-dot-frock', 'Black and white polka dot layered frock on a hanger', 'Dots in layers'),
  d('blue-diagonal-fabric-folds', 'Sky blue fabric with diagonal pleated fold texture', 'Blue on the diagonal', 'fabric'),
  d('blue-pearl-ruffle-frock', 'Teal blue pearl-studded frock with ruffled tulle hem', 'A shimmer of blue'),
  d('butterfly-thread-aari-maggam-work', 'Colourful butterfly thread embroidery on purple fabric — Aari and Maggam work', 'Butterfly in thread — Aari Work & Maggam Work', 'aari-maggam', {course: 'Aari Work & Maggam Work'}),
  d('citrus-layered-tulle-frock', 'Yellow, green and pink layered tulle frock on a hanger', 'Citrus in layers'),
  d('cobalt-pearl-tulle-frock', 'Cobalt blue tulle frock with pearl bodice on a hanger', 'Pearls on cobalt'),
  d('emerald-scalloped-fabric', 'Emerald green fabric with scalloped smocking texture', 'Emerald scallops', 'fabric'),
  d('floral-pink-collar-frock', 'Purple floral frock with magenta Peter Pan collar on a hanger', 'A collar in bloom'),
  d('gold-branch-aari-maggam-work', 'Gold beaded branch embroidery on magenta fabric — Aari and Maggam work', 'A branch in gold — Aari Work & Maggam Work', 'aari-maggam', {course: 'Aari Work & Maggam Work'}),
  d('gold-gathered-fabric', 'Gold satin fabric gathered into a pearl-studded texture', 'Gathered in gold', 'fabric'),
  d('lavender-silver-trim-dress', 'Lavender gown with silver trim on a hanger', 'Edged in silver'),
  d('midnight-petal-fabric-texture', 'Black fabric folded into petals with pearl centres', 'Midnight petals', 'fabric'),
  d('mint-floral-ruffle-frock', 'Mint green ruffled frock with fabric flower on the shoulder', 'Mint in motion'),
  d('mint-rose-tiered-frock', 'Pink and mint tiered frock with petal waistband', 'Mint meets rose'),
  d('mustard-floral-tiered-dress', 'Mustard floral tiered long dress with puff sleeves', 'Petals in tiers'),
  d('olive-wave-fabric-texture', 'Olive satin fabric with wave smocking texture', 'Waves in olive', 'fabric'),
  d('pearl-embellished-fabric-folds', 'Ivory fabric folds embellished with pearls', 'Pearls in the folds', 'fabric'),
  d('pink-blue-floral-frock', 'Pink and blue floral print frock on a hanger', 'Garden in pink'),
  d('pink-pastel-floral-frock', 'Pastel pink floral frock on a hanger against a teal wall', 'Petals on pink'),
  d('red-blue-festive-lehenga', 'Festive lehenga with blue brocade skirt, red blouse and dupatta on a rack', 'A festive twirl'),
  d('red-floral-bow-frock', 'Red floral net frock with large satin bow', 'A bow in bloom'),
  d('rose-violet-tiered-frock', 'Rose to violet ombre tiered ruffle frock with pearl detail', 'From rose to violet'),
  d('tangerine-bow-frock', 'Tangerine orange tulle frock with back bow', 'Tangerine twirl'),
  d('teal-bow-ruffle-frock', 'Teal satin frock with bow and ruffled hem', 'A bow in teal'),
  d('teal-neckline-aari-maggam-work', 'Teal blouse with gold and red Aari and Maggam neckline embroidery', 'Along the neckline — Aari Work & Maggam Work', 'aari-maggam', {course: 'Aari Work & Maggam Work'}),
  d('teal-scalloped-embroidered-top', 'Teal and mint scalloped embroidered sleeveless top with tie front', 'Scalloped in teal'),
  d('violet-ruffle-frock', 'Violet ruffled frock with pleated bodice', 'Ruffles in violet'),
  d('yellow-floral-frock', 'Yellow floral frock with flutter sleeves', 'A little field of flowers')
];

/* ---------- Carousel source images (26) ----------
 * The original Drive folders had generic filenames and two folders both named “3”.
 * Folder names below are LOCAL working names, not client-approved groupings.
 * Images are used here only as individual pictures; no carousel order is published.
 * See src/data/carousels.js for the pending carousel configuration.
 */
const c = (path, alt, caption, category, kind = 'poster', extra = {}) =>
  img(`carousels/${path}`, alt, {caption, category, kind, ...extra});

export const carouselImages = {
  // Standalone posters (single images, not slides)
  fabricPainting: c('standalone-posters/fabric-painting', 'Fabric Painting Basic to Advanced poster — hand painting a pink hibiscus flower on fabric', 'Fabric Painting — Basic to Advanced', 'course-posters', 'poster', {course: 'Fabric Painting — Basic to Advanced'}),

  // Real classroom photographs (framed as “Classroom diary”)
  embroideryFrame: c('classroom-diary/at-the-embroidery-frame', 'Students working together at large embroidery frames in the Bhavani classroom', 'At the embroidery frame', 'classroom', 'classroom'),
  insideClassroom: c('classroom-diary/inside-the-bhavani-classroom', 'Women learning cutting and stitching inside the Bhavani Fashion Designing classroom, Dilsukhnagar', 'Inside the Bhavani classroom', 'classroom', 'classroom'),
  measureMarkCut: c('classroom-diary/measure-mark-and-cut', 'Students measuring, marking and cutting fabric on the classroom floor', 'Measure, mark and cut', 'classroom', 'classroom'),
  patternsTakeShape: c('classroom-diary/patterns-take-shape', 'Students laying out fabric patterns between sewing machines in class', 'Patterns take shape', 'classroom', 'classroom'),
  demonstration: c('classroom-diary/watch-the-demonstration', 'Students watching a teacher’s stitching demonstration in class', 'Watch the demonstration', 'classroom', 'classroom'),

  // Real team / community photographs (framed as “Team album”)
  momentToListen: c('team-album/a-moment-to-listen', 'Students seated and listening during a Bhavani class session', 'A moment to listen', 'classroom', 'classroom'),
  sideBySide: c('team-album/learning-side-by-side', 'Women learning side by side on the classroom floor with fabric and notes', 'Learning side by side', 'classroom', 'classroom'),
  lunchWithTeam: c('team-album/lunch-with-the-team', 'Bhavani students and team sharing lunch together in the classroom', 'Lunch with the team', 'classroom', 'classroom'),
  meetTheTeam: c('team-album/meet-the-bhavani-team', 'Group photo of the Bhavani Fashion Designing team and students', 'Meet the Bhavani team', 'classroom', 'classroom'),
  community: c('team-album/our-bhavani-community', 'Large group photos of the Bhavani Fashion Designing community', 'Our Bhavani community', 'classroom', 'classroom'),

  // Designed carousel slides — only shown inside approved carousels (none yet)
  blouseHowItTakesShape: c('blouse-making/how-a-blouse-takes-shape', 'Magenta blouse with gold embroidery beside paper pattern pieces', 'How a blouse takes shape', 'slides'),
  blouseCutPattern: c('blouse-making/cut-the-pattern', 'Paper blouse pattern pinned on magenta silk with scissors and tailor’s chalk', 'Cut the pattern', 'slides'),
  blouseStitch: c('blouse-making/stitch-the-blouse', 'Sewing machine stitching magenta brocade blouse panels', 'Stitch the blouse', 'slides'),
  blouseAddMaggam: c('blouse-making/add-maggam-work', 'Magenta blouse sleeve with gold Maggam embroidery on a hoop', 'Add Maggam work', 'slides'),
  overviewWhatCanYouLearn: c('course-overview/what-can-you-learn', 'What can you learn at Bhavani — magenta blouse on a pattern sheet', 'What can you learn at Bhavani?', 'slides'),
  overviewDesignCutStitch: c('course-overview/design-cut-stitch', 'Design, cut, stitch — Fashion Designing, Tailoring & Master Cutting, Pattern Making & Cutting', 'Design, cut, stitch', 'slides'),
  overviewBlousesEmbroidery: c('course-overview/blouses-embroidery', 'Blouses and embroidery — Blouse Cutting & Stitching, Aari Work & Maggam Work', 'Blouses & embroidery', 'slides'),
  overviewDressmaking: c('course-overview/dressmaking-boutique-skills', 'Dressmaking and boutique skills — frock on display with sewing machine', 'Dressmaking & boutique skills', 'slides'),
  overviewCreative: c('course-overview/creative-courses', 'Creative courses — Fabric Painting, Block Printing, Tie & Dye, Painting, Chocolate Making', 'Creative courses', 'slides'),
  overviewAdmissions: c('course-overview/admissions-open', 'Admissions open — Dilsukhnagar and Boduppal', 'Admissions open', 'slides'),
  sareeOneThreeLooks: c('saree-three-looks/one-saree-three-looks', 'One green saree with three blouse options', 'One saree, three looks', 'slides'),
  sareeMatchingGreen: c('saree-three-looks/matching-green', 'Green saree with matching green blouse', 'Matching green', 'slides'),
  sareeRosePink: c('saree-three-looks/rose-pink', 'Green saree with contrast rose pink blouse', 'Rose pink', 'slides'),
  sareeAntiqueGold: c('saree-three-looks/antique-gold', 'Green saree with antique gold brocade blouse', 'Antique gold', 'slides')
};

/* ---------- Where images are used ---------- */

// Course card images — only where the poster itself names the course. Others show an icon.
/* ---------- Course posters (3) ---------- */
export const coursePosters = {
  painting: img('courses/painting', 'Painting course poster — a woman in a magenta saree painting pink flowers on fabric', {caption: 'Painting', category: 'course-posters', course: 'Painting', kind: 'poster', width: 1086, height: 1448}),
  patternMaking: img('courses/pattern-making-cutting', 'Pattern Making & Cutting poster — paper patterns, tailoring scissors, measuring tape and French curve on a cutting table', {caption: 'Pattern Making & Cutting', category: 'course-posters', course: 'Pattern Making & Cutting', kind: 'poster', width: 1024, height: 1536}),
  chocolate: img('courses/chocolate-making', 'Chocolate Making course poster — melted chocolate, moulds and finished filled chocolates', {caption: 'Chocolate Making', category: 'course-posters', course: 'Chocolate Making', kind: 'poster', width: 1086, height: 1448})
};

export const courseImages = {
  'Fashion Designing': posters.fashionDesigning,
  'Tailoring & Master Cutting': posters.tailoring,
  'Blouse Cutting & Stitching': posters.blouseMaggam,
  'Aari Work & Maggam Work': designPosters.find(i => i.id.endsWith('gold-branch-aari-maggam-work')),
  'Boutique Business Training': posters.boutique,
  'Stitching Services': posters.frockStitching,
  'Fabric Painting — Basic to Advanced': carouselImages.fabricPainting,
  'Block Printing': posters.blockPrinting,
  'Tie & Dye': posters.tieDye,
  'Pattern Making & Cutting': coursePosters.patternMaking,
  'Painting': coursePosters.painting,
  'Chocolate Making': coursePosters.chocolate
};

const byName = name => designPosters.find(i => i.id.endsWith(name));

// Home hero collage (first image is the LCP image — loaded with high priority)
export const heroImages = [posters.blouseMaggam, byName('berry-magenta-ruffle-frock'), byName('teal-neckline-aari-maggam-work')];

// Home “work & designs” preview (6–8 images)
export const homePreview = [
  byName('gold-branch-aari-maggam-work'),
  byName('rose-violet-tiered-frock'),
  carouselImages.insideClassroom,
  byName('red-blue-festive-lehenga'),
  byName('teal-neckline-aari-maggam-work'),
  byName('cobalt-pearl-tulle-frock'),
  carouselImages.measureMarkCut,
  byName('mint-rose-tiered-frock')
];

// Home Instagram section — recent posters
export const instagramPreview = [posters.brand, posters.blouseBacks, posters.sareeColour, posters.tieDye];


/* ---------- Carousels on pages (any order works — these are single images, not sequenced sets) ---------- */

// Home “Made at Bhavani” lookbook and Gallery featured carousel
export const showcaseSlides = [
  byName('gold-branch-aari-maggam-work'),
  byName('rose-violet-tiered-frock'),
  byName('butterfly-thread-aari-maggam-work'),
  byName('red-blue-festive-lehenga'),
  byName('teal-neckline-aari-maggam-work'),
  byName('cobalt-pearl-tulle-frock'),
  byName('berry-magenta-ruffle-frock'),
  byName('mint-rose-tiered-frock'),
  byName('lavender-silver-trim-dress')
];

// Boduppal page — designs created at Bhavani (no claim about which courses run at Boduppal)
export const designSlides = [
  byName('teal-bow-ruffle-frock'),
  byName('pink-blue-floral-frock'),
  byName('mustard-floral-tiered-dress'),
  byName('tangerine-bow-frock'),
  byName('violet-ruffle-frock'),
  byName('floral-pink-collar-frock'),
  byName('citrus-layered-tulle-frock')
];

// About page — real classroom and team photographs
export const classroomSlides = [
  carouselImages.insideClassroom,
  carouselImages.demonstration,
  carouselImages.measureMarkCut,
  carouselImages.patternsTakeShape,
  carouselImages.embroideryFrame,
  carouselImages.meetTheTeam,
  carouselImages.sideBySide,
  carouselImages.momentToListen,
  carouselImages.lunchWithTeam,
  carouselImages.community
];

/* ---------- Gallery ---------- */
export const galleryCategories = [
  {id: 'all', label: 'All'},
  {id: 'course-posters', label: 'Course posters'},
  {id: 'aari-maggam', label: 'Aari & Maggam Work'},
  {id: 'dresses', label: 'Dress & frock designs'},
  {id: 'blouse-saree', label: 'Blouse & saree ideas'},
  {id: 'fabric', label: 'Fabric details'},
  {id: 'classroom', label: 'Classroom & team'}
];

export const gallery = [
  ...designPosters.filter(i => i.category === 'aari-maggam'),
  ...Object.values(posters).filter(i => i.category === 'course-posters' && i !== posters.brand),
  carouselImages.fabricPainting,
  ...Object.values(coursePosters),
  carouselImages.insideClassroom,
  carouselImages.demonstration,
  carouselImages.measureMarkCut,
  carouselImages.patternsTakeShape,
  carouselImages.embroideryFrame,
  ...designPosters.filter(i => i.category === 'dresses'),
  posters.blouseBacks,
  posters.sareeBlouse,
  posters.sareeColour,
  ...designPosters.filter(i => i.category === 'fabric'),
  carouselImages.sideBySide,
  carouselImages.momentToListen,
  carouselImages.lunchWithTeam,
  carouselImages.meetTheTeam,
  carouselImages.community
];

// Social sharing image (1200×630, made from the selected logo)
// Decorative images that drift behind sections (approved design posters)
export const floatImages = [byName('rose-violet-tiered-frock'), byName('gold-branch-aari-maggam-work'), byName('cobalt-pearl-tulle-frock'), byName('teal-neckline-aari-maggam-work'), byName('mint-rose-tiered-frock')];

/* Clean classroom photographs cut out of the approved “Classroom diary” and “Team album” posters
 * (photo area only, no poster text) — used where a photo frame needs object-fit: cover. */
const photo = (name, alt, width, height, caption) => ({
  id: `photo-${name}`,
  src: `/images/gallery/${name}-800.webp`,
  srcSet: `/images/gallery/${name}-400.webp 400w, /images/gallery/${name}-800.webp 800w, /images/gallery/${name}.webp ${width}w`,
  full: `/images/gallery/${name}.webp`,
  width, height, alt, caption, category: 'classroom', kind: 'classroom'
});
export const photos = {
  classroom: photo('classroom-inside-photo', 'Women learning cutting and stitching together inside the Bhavani classroom', 982, 551, 'Inside the Bhavani classroom'),
  sideBySide: photo('classroom-side-by-side-photo', 'A Bhavani teacher guiding students seated with fabric and notes', 883, 741, 'Learning side by side'),
  team: photo('classroom-team-photo', 'Group photo of Bhavani Fashion Designing students and team', 929, 497, 'Meet the Bhavani team'),
  patterns: photo('classroom-patterns-photo', 'Students laying out and cutting fabric between sewing machines', 982, 468, 'Patterns take shape'),
  measure: photo('classroom-measure-photo', 'Students measuring and marking colourful fabric on the classroom floor', 905, 414, 'Measure, mark and cut')
};

export const ogImage = '/images/logo/og-image.jpg';
