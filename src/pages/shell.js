// Lo que comparten todas las páginas: menú y botón de modo.
import { mountMenu } from '../components/menu.js';
import { mountThemeToggle } from '../core/theme.js';

// Cada HTML dice qué página es con <body data-page="...">.
mountMenu(document.body.dataset.page);
mountThemeToggle();
