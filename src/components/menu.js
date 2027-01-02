// Menú de todas las páginas. Se arma aquí una sola vez para no repetirlo en cada HTML.
import '../css/menu.css';
import { OWNER_NAME } from '../config.js';
import { PAGES } from '../core/paths.js';
import { ENVELOPE, ICONS } from './icons.js';

const LINKS = [
  { id: 'home', label: 'Inicio' },
  { id: 'money', label: 'Dinero' },
  { id: 'calendar', label: 'Calendario' },
  { id: 'projects', label: 'Proyectos' },
];

/** Pone el menú antes del contenido y marca la página actual. */
export function mountMenu(currentId) {
  const items = LINKS.map(({ id, label }) => {
    const current = id === currentId ? ' aria-current="page"' : '';
    return `<li><a href="${PAGES[id]}"${current}>
      <span class="menu-icon">${ICONS[id]}</span><span class="menu-label">${label}</span>
    </a></li>`;
  });

  const menu = document.createElement('nav');
  menu.className = 'menu';
  menu.setAttribute('aria-label', 'Secciones');
  menu.innerHTML = `
    <div class="menu-greeting"><strong>Hola,<br />${OWNER_NAME}</strong>${ENVELOPE}</div>
    <ul>${items.join('')}</ul>`;
  document.querySelector('.app').prepend(menu);
}
