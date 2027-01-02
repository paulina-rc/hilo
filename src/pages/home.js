// Página de inicio. Cada página tiene su archivo en src/pages/.
import './shell.js';
import { formatLongDay } from '../core/dates.js';

document.querySelector('h1').textContent = formatLongDay();
