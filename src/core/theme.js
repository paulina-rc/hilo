// Modo claro y oscuro. Se recuerda en cada dispositivo; public/theme-init.js lo lee al abrir.
import { ICONS } from '../components/icons.js';

const STORAGE_KEY = 'hilo-theme';

function currentTheme() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

/** Pinta la barra de estado del celular del mismo color que el fondo. */
function paintStatusBar() {
  const base = getComputedStyle(document.documentElement).getPropertyValue('--base').trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', base);
}

/** Pone el botón de modo en la barra de arriba. */
export function mountThemeToggle() {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'icon-button';

  function render() {
    const dark = currentTheme() === 'dark';
    button.innerHTML = dark ? ICONS.sun : ICONS.moon;
    button.setAttribute('aria-label', dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    paintStatusBar();
  }

  button.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Si no se puede guardar, el cambio dura hasta cerrar la página.
    }
    render();
  });

  render();
  document.querySelector('.topbar').append(button);
}
