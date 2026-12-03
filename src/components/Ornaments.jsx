/*
 * Decorative fashion illustrations drawn as inline SVG (no image downloads).
 * All are aria-hidden. Colours come from CSS (currentColor / theme tokens).
 */

/* Line-art fashion sketch (gown on a croquis) */
export function Sketch({className = ''}) {
  return (
    <svg className={`orn orn-sketch ${className}`} viewBox="0 0 120 220" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="60" cy="18" r="9"/>
        <path d="M56 27v6M64 27v6M48 36c4-3 20-3 24 0l-3 24c-2 6-16 6-18 0z"/>
        <path d="M44 38c-6 10-8 22-6 34M76 38c6 10 8 22 6 34"/>
        <path d="M51 62c-10 30-28 70-36 140h90c-8-70-26-110-36-140"/>
        <path d="M40 120c12 6 28 6 40 0M30 160c18 8 42 8 60 0M22 196c22 8 54 8 76 0" strokeDasharray="2 4"/>
      </g>
    </svg>
  );
}

/* Measuring tape ribbon */
export function Tape({className = ''}) {
  return (
    <svg className={`orn orn-tape ${className}`} viewBox="0 0 200 120" aria-hidden="true">
      <path d="M8 96C40 20 92 112 120 60S188 18 194 40" fill="none" stroke="#e9c77d" strokeWidth="18" strokeLinecap="round"/>
      <path d="M8 96C40 20 92 112 120 60S188 18 194 40" fill="none" stroke="#9c6b1c" strokeWidth="18" strokeDasharray="1.2 6" strokeLinecap="butt" opacity=".55"/>
    </svg>
  );
}

/* Tailoring scissors */
export function Scissors({className = ''}) {
  return (
    <svg className={`orn orn-scissors ${className}`} viewBox="0 0 160 120" aria-hidden="true">
      <g fill="none" stroke="#c9a063" strokeWidth="5" strokeLinecap="round">
        <ellipse cx="30" cy="86" rx="18" ry="14" transform="rotate(-20 30 86)"/>
        <ellipse cx="34" cy="38" rx="18" ry="14" transform="rotate(20 34 38)"/>
        <path d="M46 78 150 22M48 46l104 58" stroke="#a7acb3" strokeWidth="6"/>
      </g>
      <circle cx="78" cy="62" r="4" fill="#c9a063"/>
    </svg>
  );
}

/* Soft silk shape for behind collages and bands */
export function Silk({className = ''}) {
  return (
    <svg className={`orn orn-silk ${className}`} viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="silkGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6c9d4"/><stop offset=".5" stopColor="#fbe3e8"/><stop offset="1" stopColor="#e99ab0"/>
        </linearGradient>
      </defs>
      <path d="M0 80C80 10 150 140 240 70S380 20 400 60V300H0z" fill="url(#silkGrad)" opacity=".75"/>
      <path d="M0 150C90 90 170 210 260 140S370 110 400 130" fill="none" stroke="#fff" strokeWidth="3" opacity=".6"/>
    </svg>
  );
}

/* Gold leaf flourish */
export function Leaf({className = ''}) {
  return (
    <svg className={`orn orn-leaf ${className}`} viewBox="0 0 120 60" aria-hidden="true">
      <g fill="#d4a64f">
        <path d="M6 54C40 40 70 30 114 8" fill="none" stroke="#c9a063" strokeWidth="2"/>
        <path d="M30 44c-2-12 6-20 16-20-2 10-6 18-16 20zM52 34c-2-12 6-20 16-20-2 10-6 18-16 20zM74 24c-2-12 6-18 16-18-2 10-6 16-16 18z"/>
        <path d="M34 46c10-6 20-4 26 4-10 4-18 2-26-4zM58 36c10-6 20-4 26 4-10 4-18 2-26-4z" opacity=".8"/>
      </g>
    </svg>
  );
}

/* Thin gold rule with a centre diamond */
export function GoldRule({className = ''}) {
  return <span className={`gold-rule ${className}`} aria-hidden="true"><i/><b/><i/></span>;
}
