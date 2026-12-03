/* Section heading: small eyebrow, serif title, gold ornament, optional subtitle. */
import {Ornament} from './Decor';

export default function SectionHeading({id, eyebrow, title, subtitle, align = 'center', as: Tag = 'h2', lang, children}) {
  return (
    <header className={`section-heading align-${align}`} data-reveal>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag id={id} lang={lang}>{title}</Tag>
      <Ornament/>
      {subtitle && <p className="section-sub">{subtitle}</p>}
      {children}
    </header>
  );
}
