// Íconos y dibujo del panel, en SVG. Son textos fijos escritos aquí: nunca se arman
// con algo que escriba la usuaria, por eso se pueden insertar como HTML.

function icon(shapes) {
  return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes}</svg>`;
}

export const ICONS = {
  home: icon('<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'),
  money: icon('<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 8l9 6 9-6"/>'),
  calendar: icon(
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  ),
  projects: icon('<path d="M3 6h6l2 3h10v10H3z"/>'),
  moon: icon('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>'),
  sun: icon(
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
  ),
};

/** Sobre con las tres áreas adentro: dinero, calendario y proyectos. */
export const ENVELOPE = `
  <svg viewBox="0 0 180 116" aria-hidden="true">
    <path d="M10 62L90 14l80 48v54H10z" fill="var(--drawing-inside)"/>
    <path d="M118 40h15l5 6h24v46h-44z" fill="#c9a8ff"/>
    <rect x="66" y="8" width="48" height="90" rx="6" fill="#ffffff"/>
    <path d="M66 24V14a6 6 0 0 1 6-6h36a6 6 0 0 1 6 6v10z" fill="#6b43a8"/>
    <path d="M76 36h.1M90 36h.1M104 36h.1M76 50h.1M90 50h.1M104 50h.1" stroke="#ad92d6" stroke-width="7" stroke-linecap="round"/>
    <circle cx="42" cy="46" r="21" fill="#ffd778"/>
    <text x="42" y="55" text-anchor="middle" font-size="25" font-weight="700" fill="#2a1c3d">₡</text>
    <path d="M10 62l80 38 80-38v54H10z" fill="#6b43a8"/>
  </svg>`;
