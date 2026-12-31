const paths = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  check: <><circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
  chart: <path d="M4 20h16M7 17v-5M12 17V5M17 17V9"/>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.86 3.22-.08-.02a1.7 1.7 0 0 0-1.8.65l-.05.07H8l-.05-.07a1.7 1.7 0 0 0-1.8-.65l-.08.02-1.86-3.22.06-.06A1.7 1.7 0 0 0 4.6 15l-.08-.03v-3.94L4.6 11a1.7 1.7 0 0 0-.34-1.88l-.06-.06 1.86-3.22.08.02a1.7 1.7 0 0 0 1.8-.65L8 5.14h8l.05.07a1.7 1.7 0 0 0 1.8.65l.08-.02 1.86 3.22-.06.06A1.7 1.7 0 0 0 19.4 11l.08.03v3.94Z"/></>,
  flame: <path d="M12 22c4 0 7-2.7 7-6.4 0-3-1.8-5-3.5-6.5.1 2-1 2.8-1 2.8C14.5 7 12 4.3 9.7 2c.3 3.4-1 5.1-2.4 6.8C5.9 10.4 5 12.5 5 15c0 4 3 7 7 7Zm0-3c-1.5 0-2.5-1-2.5-2.4 0-1.2.8-2.2 2.4-3.6.1 1.5.8 2.1 1.6 2.8.6.5 1 1.1 1 1.8 0 .8-1 1.4-2.5 1.4Z"/>,
  arrow: <path d="M5 12h14M14 7l5 5-5 5"/>,
  chevron: <path d="m9 18 6-6-6-6"/>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
  close: <path d="M5 5l14 14M19 5 5 19"/>,
  panel: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/></>,
}

export default function Icon({ name, size = 19 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}
