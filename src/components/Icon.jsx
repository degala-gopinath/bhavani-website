/* Decorative line icons (24×24, stroke = currentColor). Add new ones to `paths`. */

const paths = {
  scissors: <><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/></>,
  needle: <><path d="M19 5 6 18"/><path d="M17 3.5l3.5 3.5"/><path d="M6 18c-3-1-3-5 0-6s5 1 6-2"/></>,
  dress: <><path d="M9 3h6l-1.2 4.5L18 21H6l4.2-13.5z"/><path d="M9 3c1 2.2 5 2.2 6 0M8 14h8"/></>,
  flower: <><circle cx="12" cy="12" r="2.4"/><path d="M12 9.6C10 5 14 5 12 9.6M14.4 12c4.6-2 4.6 2 0 0M12 14.4c2 4.6-2 4.6 0 0M9.6 12c-4.6 2-4.6-2 0 0"/><path d="M13.7 10.3c3.5-3.5 4.9-.7 0 0M13.7 13.7c3.5 3.5.7 4.9 0 0M10.3 13.7c-3.5 3.5-4.9.7 0 0M10.3 10.3c-3.5-3.5-.7-4.9 0 0"/></>,
  ruler: <><path d="M3 17 17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/></>,
  store: <><path d="M3 9l2-5h14l2 5M4 9v11h16V9M3 9h18"/><path d="M9 20v-6h6v6"/></>,
  hanger: <><path d="M10 6.5a2 2 0 1 1 2 2c-.6 0-1 .5-1 1.2V10l9.5 6.2c.8.5.4 1.8-.5 1.8H4c-.9 0-1.3-1.3-.5-1.8L11 10"/></>,
  brush: <><path d="M14 4.5 19.5 10 12 17.5 6.5 12z"/><path d="M6.5 12C3 12 4 17 2.5 20c3 .5 8.5-.5 9.5-2.5"/><path d="M16.5 2l5.5 5.5"/></>,
  stamp: <><rect x="4" y="14" width="16" height="5" rx="1"/><path d="M9 14V9h6v5M10.5 9V5a1.5 1.5 0 0 1 3 0v4M7 22h10"/></>,
  swirl: <><circle cx="12" cy="12" r="9"/><path d="M12 12c0-1.5 2-1.5 2 0 0 2.5-4 2.5-4 0 0-3.5 6-3.5 6 0 0 4.5-8 4.5-8 0"/></>,
  palette: <><path d="M12 3a9 9 0 1 0 0 18c1.3 0 2-1 1.6-2.2-.5-1.4.4-2.8 1.9-2.8H18c1.7 0 3-1.3 3-3 0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/></>,
  choco: <><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M5 9h14M5 15h14M12 3v18"/></>,
  award: <><circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/></>,
  heart: <><path d="M12 20s-7.5-4.6-9-9.5C2 6.8 5.6 3.8 9 5.6c1.3.7 2.3 1.9 3 3 .7-1.1 1.7-2.3 3-3 3.4-1.8 7 1.2 6 4.9-1.5 4.9-9 9.5-9 9.5z"/></>,
  pin: <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></>,
  phone: <><path d="M5 3h3.5l1.5 5-2.2 1.4a11 11 0 0 0 6.8 6.8L16 14l5 1.5V19a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  insta: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/></>,
  whatsapp: <><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 8.5c0 3.5 2.6 6.5 6.5 6.5l1-1.6-2.1-1-1 .9c-1-.4-2-1.4-2.4-2.4l.9-1-1-2.1z"/></>,
  pause: <><path d="M9 5v14M15 5v14"/></>,
  play: <><path d="M7 4.5v15l12-7.5z"/></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
  close: <><path d="M6 6l12 12M18 6 6 18"/></>,
  chevronLeft: <><path d="m15 5-7 7 7 7"/></>,
  chevronRight: <><path d="m9 5 7 7-7 7"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></>,
  sparkle: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></>,
  image: <><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-8 8"/></>
};

export default function Icon({name, size = 24, className = '', strokeWidth = 1.5}) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor"
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  );
}
