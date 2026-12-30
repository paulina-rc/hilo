// Rutas del sitio desde la base configurable (BASE_PATH). Si el sitio se muda a otro
// dominio o carpeta, solo cambia BASE_PATH; el código no se toca.

const BASE = import.meta.env.BASE_URL;

/** Arma una URL interna: url('dinero.html') → '/hilo/dinero.html'. */
export function url(path = '') {
  return BASE + path.replace(/^\/+/, '');
}

// Páginas del sistema en un solo lugar. Agregar aquí cada página nueva.
export const PAGES = {
  home: url(''),
  money: url('dinero.html'),
  calendar: url('calendario.html'),
  projects: url('proyectos.html'),
};
