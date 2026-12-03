/*
 * COURSES — exactly the 12 courses in the Developer Brief (section 5). Do not add or rename.
 * `detail` is the confirmed description. Fees and durations are intentionally not published.
 * Never list Cooking or Entertainment — they are not confirmed courses.
 */
import {courseImages} from './assets';

const course = (name, slug, group, icon, detail, extra = {}) => ({
  name,
  slug,
  group, // 'core' | 'creative'
  icon, // decorative line icon shown when no approved image exists
  detail,
  audience: 'Women and girls', // institute-level audience from the brief
  image: courseImages[name] || null,
  note: null,
  ...extra
});

export const courses = [
  // Core courses (7)
  course('Fashion Designing', 'fashion-designing', 'core', 'dress', 'Professional fashion designing — designing skills for boutique and own use.'),
  course('Tailoring & Master Cutting', 'tailoring-master-cutting', 'core', 'scissors', 'Tailoring with master-level cutting.'),
  course('Blouse Cutting & Stitching', 'blouse-cutting-stitching', 'core', 'needle', 'Blouse cutting and stitching — a core earning skill.'),
  course('Aari Work & Maggam Work', 'aari-maggam-work', 'core', 'flower', 'Aari and Maggam embroidery work.'),
  course('Pattern Making & Cutting', 'pattern-making-cutting', 'core', 'ruler', 'Pattern making and cutting.'),
  course('Boutique Business Training', 'boutique-business-training', 'core', 'store', 'How to start and run your own boutique.'),
  course('Stitching Services', 'stitching-services', 'core', 'hanger', 'Frocks and all types of dresses.'),

  // Creative courses (5)
  course('Fabric Painting — Basic to Advanced', 'fabric-painting', 'creative', 'brush', 'Techniques, tools, colour blending, designs, traditional and modern art.'),
  course('Block Printing', 'block-printing', 'creative', 'stamp', '5 methods, 10 types, including Floral, Paisley, and Geometric.'),
  course('Tie & Dye', 'tie-and-dye', 'creative', 'swirl', 'Tie and dye techniques.'),
  course('Painting', 'painting', 'creative', 'palette', 'Painting course.'),
  course('Chocolate Making', 'chocolate-making', 'creative', 'choco', 'Chocolate making course.')
];

export const courseGroups = [
  {id: 'core', title: 'Core courses', intro: 'Stitching, cutting, embroidery and boutique skills — the foundation for earning.'},
  {id: 'creative', title: 'Creative courses', intro: 'Painting, printing and dyeing techniques, plus chocolate making.'}
];

// Home page “What you can learn” — the six courses named in the brief, in that order.
export const featuredCourseNames = [
  'Fashion Designing',
  'Blouse Cutting & Stitching',
  'Aari Work & Maggam Work',
  'Tailoring & Master Cutting',
  'Fabric Painting — Basic to Advanced',
  'Boutique Business Training'
];

export const featuredCourses = featuredCourseNames.map(n => courses.find(c => c.name === n));

// Enquiry form dropdown: all 12 courses + “Not sure”
export const courseOptions = [...courses.map(c => c.name), 'Not sure'];

export const findCourse = value => courses.find(c => c.slug === value || c.name === value) || null;
