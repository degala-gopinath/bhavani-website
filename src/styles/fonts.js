/*
 * Self-hosted fonts (no Google Fonts request → faster, no layout-blocking CSS from another server).
 * Only the Latin subset and the weights actually used are loaded.
 * Roman Telugu headlines are written in Latin letters, so Latin is enough; Noto Sans Telugu is
 * in the CSS fallback stack for any Telugu script text added later.
 */
import '@fontsource/playfair-display/latin-500.css';
import '@fontsource/playfair-display/latin-600.css';
import '@fontsource/playfair-display/latin-500-italic.css';
import '@fontsource/jost/latin-400.css';
import '@fontsource/jost/latin-500.css';
import '@fontsource/jost/latin-600.css';
import '@fontsource/great-vibes/latin-400.css'; // script accent in the Home hero
