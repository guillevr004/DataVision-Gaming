import type { ReactNode } from 'react'
import type { IconName } from '../types'

export function Icon({ name, size = 18, className = '' }: { name: IconName; size?: number; className?: string }) {
  const paths: Record<IconName, ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    upload: <><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/></>,
    sliders: <><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="7" cy="18" r="2"/></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></>,
    spark: <><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/><path d="M19 17l.7 2.3L22 20l-2.3.7L19 23l-.7-2.3L16 20l2.3-.7z"/></>,
    file: <><path d="M6 2h8l4 4v16H6z"/><path d="M14 2v5h5M9 12h6M9 16h6"/></>,
    palette: <><path d="M12 3a9 9 0 100 18h1.5a1.5 1.5 0 000-3H12a2 2 0 010-4h4a5 5 0 005-5c0-3.3-4-6-9-6z"/><circle cx="7.5" cy="10" r=".8" fill="currentColor"/><circle cx="10" cy="6.5" r=".8" fill="currentColor"/><circle cx="15" cy="7" r=".8" fill="currentColor"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></>,
    bell: <><path d="M18 8a6 6 0 00-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.6v.2h-4V21a1.7 1.7 0 00-1-1.6 1.7 1.7 0 00-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 00.3-1.9A1.7 1.7 0 003 14H2.8v-4H3a1.7 1.7 0 001.6-1 1.7 1.7 0 00-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 001.9.3A1.7 1.7 0 0010 3v-.2h4V3a1.7 1.7 0 001 1.6 1.7 1.7 0 001.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 00-.3 1.9 1.7 1.7 0 001.6 1h.2v4H21a1.7 1.7 0 00-1.6 1z"/></>,
    chevron: <path d="M9 18l6-6-6-6"/>, arrow: <path d="M5 12h14M14 7l5 5-5 5"/>,
    check: <path d="M5 12l4 4L19 6"/>, database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></>,
    gamepad: <><path d="M8 8h8a6 6 0 015.7 7.8l-1 3a2.5 2.5 0 01-4.4.7L14.8 17H9.2l-1.5 2.5a2.5 2.5 0 01-4.4-.7l-1-3A6 6 0 018 8z"/><path d="M7 11v4M5 13h4M17 12h.01M19 14h.01"/></>,
    trend: <><path d="M3 18l6-6 4 4 8-9"/><path d="M16 7h5v5"/></>, layers: <><path d="M12 2l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5M3 17l9 5 9-5"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></>,
    download: <><path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 19v2h16v-2"/></>,
    send: <><path d="M22 2L9 15"/><path d="M22 2l-7 20-4-9-9-4z"/></>, clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v6l4 2"/></>,
    filter: <path d="M3 4h18l-7 8v6l-4 2v-8z"/>, eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/></>,
    x: <path d="M5 5l14 14M19 5L5 19"/>, refresh: <><path d="M20 7V3l-3 3a8 8 0 10.8 11"/><path d="M20 3v5h-5"/></>,
    trash: <><path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6"/></>, wand: <><path d="M4 20L18 6M15 3l6 6M7 3v4M5 5h4M18 15v5M15.5 17.5h5"/></>,
    table: <><rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9h18M9 9v11"/></>, bar: <><path d="M4 20V10h4v10M10 20V4h4v16M16 20v-7h4v7"/></>,
    line: <><path d="M3 18l5-6 4 3 8-10"/><circle cx="8" cy="12" r="1"/><circle cx="12" cy="15" r="1"/><circle cx="20" cy="5" r="1"/></>, pie: <><path d="M12 2v10h10A10 10 0 1012 2z"/><path d="M15 2.5A9 9 0 0121.5 9H15z"/></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
  }
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}