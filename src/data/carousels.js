/*
 * CAROUSEL CONFIGURATION — PENDING SURYA'S CONFIRMATION. Nothing here is shown on the public site.
 *
 * Why: the original Drive “Carousels” folder had generic filenames (file_0000….png) and TWO
 * subfolders both named “3”. The grouping below comes from local working folder names and the
 * slide numbers printed on some images — that is NOT client approval. The brief says to use the
 * Poster & Carousel Services Sheet (27 Nov 2026) for slide order, and it has not been supplied.
 *
 * To publish a carousel after confirmation:
 *   1. Put the slides in the confirmed order in `slides`.
 *   2. Set `approved: true` on that carousel.
 *   3. Set approvals.carousels = true in src/config/site.js.
 * The <Carousel> component (src/components/Carousel.jsx) then renders it on the Gallery page.
 */
import {carouselImages as c} from './assets';

export const carousels = [
  {
    id: 'blouse-making',
    title: 'How a blouse takes shape',
    originalFolder: '“2” (27 Nov) — shared with 2 standalone posters',
    approved: false,
    // Order below follows the numbers printed on the slides (1/4 … 4/4) — still to be confirmed.
    slides: [c.blouseHowItTakesShape, c.blouseCutPattern, c.blouseStitch, c.blouseAddMaggam]
  },
  {
    id: 'course-overview',
    title: 'What can you learn at Bhavani?',
    originalFolder: '“3” — 6 files, 27 Nov (one of two folders named “3”)',
    approved: false,
    slides: [c.overviewWhatCanYouLearn, c.overviewDesignCutStitch, c.overviewBlousesEmbroidery, c.overviewDressmaking, c.overviewCreative, c.overviewAdmissions]
  },
  {
    id: 'saree-three-looks',
    title: 'One saree, three looks',
    originalFolder: '“1” (27 Nov)',
    approved: false,
    slides: [c.sareeOneThreeLooks, c.sareeMatchingGreen, c.sareeRosePink, c.sareeAntiqueGold]
  },
  {
    id: 'classroom-diary',
    title: 'Classroom diary',
    originalFolder: '“4” — 5 files',
    approved: false,
    slides: [c.insideClassroom, c.demonstration, c.measureMarkCut, c.patternsTakeShape, c.embroideryFrame]
  },
  {
    id: 'team-album',
    title: 'Team album',
    originalFolder: '“3” — 5 files, 28 Nov (the other folder named “3”)',
    approved: false,
    slides: [c.meetTheTeam, c.momentToListen, c.sideBySide, c.lunchWithTeam, c.community]
  }
];

export const approvedCarousels = carousels.filter(x => x.approved);
