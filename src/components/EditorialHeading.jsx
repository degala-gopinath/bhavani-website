/*
 * Numbered editorial heading:
 *   02. ─────────── What You Can Learn
 *   Fashion Designing nunchi
 *   Maggam Work varaku          ← accent line (magenta)
 *
 *   <EditorialHeading id="x" num="02" label="What You Can Learn" title="…" accent="…" align="left|center" sub="…"/>
 */
import {GoldRule} from './Ornaments';

export default function EditorialHeading({id, num, label, title, accent, sub, align = 'left', lang, as: Tag = 'h2', light = false, children}) {
  return (
    <header className={`ed-head ed-${align}${light ? ' is-light' : ''}`} data-reveal>
      <p className="ed-label">
        {num && <span className="ed-num">{num}.</span>}
        <span className="ed-line" aria-hidden="true"/>
        <span>{label}</span>
      </p>
      <Tag id={id} lang={lang} className="ed-title">
        {title}{accent && <> <span className="ed-accent">{accent}</span></>}
      </Tag>
      {align === 'center' && <GoldRule/>}
      {sub && <p className="ed-sub">{sub}</p>}
      {children}
    </header>
  );
}
