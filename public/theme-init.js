// Pone el modo claro u oscuro antes de dibujar la página, para que no parpadee.
// Va en public/ y sin type="module" porque tiene que correr primero que todo lo demás.
(function () {
  let theme = null;
  try {
    theme = localStorage.getItem('hilo-theme');
  } catch {
    // Sin almacenamiento disponible se usa el modo del dispositivo.
  }
  if (theme !== 'light' && theme !== 'dark') {
    theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.dataset.theme = theme;
})();
