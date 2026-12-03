/*
 * Quiet decorative details (no continuous animation — the site should feel calm and fast).
 */

/* Small gold ornament used under section titles: line · diamond · line */
export function Ornament() {
  return (
    <span className="ornament" aria-hidden="true">
      <i/><b/><i/>
    </span>
  );
}

/* Round boutique seal placed on the hero image (static). */
export function Seal({top = 'Certificate', bottom = 'provided'}) {
  return (
    <span className="seal" aria-hidden="true">
      <span>{top}</span>
      <span>{bottom}</span>
    </span>
  );
}
