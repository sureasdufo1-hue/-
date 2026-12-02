// Representative clean 24x24 SVG icons for the Tools / Tech Stack section.

const ICONS = {
  js: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" stroke-width="1.6"/>
    <path d="M10.5 9.5v5.2c0 1.2-.6 1.8-1.7 1.8-.6 0-1.1-.2-1.5-.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
    <path d="M16.8 10.6c-.4-.7-1.1-1.1-1.9-1.1-1.1 0-1.8.6-1.8 1.5 0 1 .7 1.4 1.9 1.8 1.3.4 2.1.9 2.1 2 0 1.1-.9 1.8-2.2 1.8-1.1 0-1.9-.4-2.4-1.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
  </svg>`,

  canvas: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <polygon points="12,3 20,7.8 20,16.2 12,21 4,16.2 4,7.8" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M12 3v18M4 7.8l16 8.4M20 7.8L4 16.2" stroke="currentColor" stroke-width="1.15" opacity="0.6"/>
    <circle cx="12" cy="12" r="2.2" fill="currentColor"/>
    <circle cx="12" cy="3" r="1.4" fill="currentColor"/>
    <circle cx="20" cy="16.2" r="1.4" fill="currentColor"/>
    <circle cx="4" cy="16.2" r="1.4" fill="currentColor"/>
  </svg>`,

  vite: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M13.6 2.8 5.2 13.1h5.8l-1.1 8.1 8.9-10.6h-5.9l.7-7.8Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" fill="currentColor" fill-opacity="0.14"/>
  </svg>`,

  node: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2.8 19.8 7.3v9.4L12 21.2l-7.8-4.5V7.3L12 2.8Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M9.2 14.8V9.2l5.6 5.6V9.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  postgres: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <ellipse cx="12" cy="6.2" rx="7.2" ry="3" stroke="currentColor" stroke-width="1.6"/>
    <path d="M4.8 6.2v11.6c0 1.66 3.22 3 7.2 3s7.2-1.34 7.2-3V6.2" stroke="currentColor" stroke-width="1.6"/>
    <path d="M4.8 12c0 1.66 3.22 3 7.2 3s7.2-1.34 7.2-3" stroke="currentColor" stroke-width="1.4" opacity="0.7"/>
  </svg>`,

  docker: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="4" y="10.5" width="3.5" height="3.2" rx="0.6" stroke="currentColor" stroke-width="1.4"/>
    <rect x="8.8" y="10.5" width="3.5" height="3.2" rx="0.6" stroke="currentColor" stroke-width="1.4"/>
    <rect x="13.6" y="10.5" width="3.5" height="3.2" rx="0.6" stroke="currentColor" stroke-width="1.4"/>
    <rect x="8.8" y="6.2" width="3.5" height="3.2" rx="0.6" stroke="currentColor" stroke-width="1.4"/>
    <rect x="13.6" y="6.2" width="3.5" height="3.2" rx="0.6" stroke="currentColor" stroke-width="1.4"/>
    <path d="M3 15.6h16.6c.8 0 1.4-.5 1.7-1.2-.9-.4-1.8-.3-2.5.1-.5 2.7-2.6 4.7-6.8 4.7-4.8 0-8.2-1.5-9-3.6Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
  </svg>`,

  python: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 3.5c-3.1 0-3.5 1.3-3.5 2.9v1.8h6.8v.9H6.2c-1.7 0-3 1.2-3 3.4s1.3 3.5 3 3.5h1.5v-2.1c0-1.8 1.5-3.2 3.3-3.2h4.2c1.4 0 2.5-1.1 2.5-2.5V6.4c0-1.6-1.5-2.9-5.7-2.9Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M12 20.5c3.1 0 3.5-1.3 3.5-2.9v-1.8H8.7v-.9h9.1c1.7 0 3-1.2 3-3.4s-1.3-3.5-3-3.5h-1.5v2.1c0 1.8-1.5 3.2-3.3 3.2H8.8c-1.4 0-2.5 1.1-2.5 2.5v1.8c0 1.6 1.5 2.9 5.7 2.9Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" opacity="0.72"/>
    <circle cx="10.2" cy="6.1" r="0.9" fill="currentColor"/>
    <circle cx="13.8" cy="17.9" r="0.9" fill="currentColor"/>
  </svg>`,

  suricata: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 3 4.8 6v5.4c0 4.6 3 8.3 7.2 9.6 4.2-1.3 7.2-5 7.2-9.6V6L12 3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M7.5 12h2.2l1.4-2.8 1.9 5.4 1.5-2.6h2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  cisco: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 11v3M7.2 8.5v5.5M10.4 6v8M13.6 8.5v5.5M16.8 6v8M20 11v3" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
    <path d="M4.5 17.5c2.2 1.4 4.8 2 7.5 2s5.3-.6 7.5-2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,

  wapples: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 3 4.8 6v5.4c0 4.6 3 8.3 7.2 9.6 4.2-1.3 7.2-5 7.2-9.6V6L12 3Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M8.2 9.5 9.8 15l2.2-4.2L14.2 15l1.6-5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  elk: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="4" y="4.5" width="16" height="4" rx="1.2" stroke="currentColor" stroke-width="1.5"/>
    <rect x="4" y="10" width="12" height="4" rx="1.2" stroke="currentColor" stroke-width="1.5"/>
    <rect x="4" y="15.5" width="16" height="4" rx="1.2" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="17.5" cy="12" r="1.4" fill="currentColor"/>
  </svg>`,

  design: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="12" cy="11" r="2" stroke="currentColor" stroke-width="1.5"/>
    <path d="M12 13v3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,

  markdown: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="5.5" width="18" height="13" rx="2.2" stroke="currentColor" stroke-width="1.5"/>
    <path d="M6.5 15V9l2.6 3.2L11.7 9v6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M16 9v6m0 0-2-2m2 2 2-2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  codex: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="7.5" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 2.5"/>
    <path d="m9.5 9.5-2.5 2.5 2.5 2.5M14.5 9.5l2.5 2.5-2.5 2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="12" cy="12" r="1.4" fill="currentColor"/>
  </svg>`,
};

export function getTechIconSvg(id) {
  return (
    ICONS[id] ||
    `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="7" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>`
  );
}
