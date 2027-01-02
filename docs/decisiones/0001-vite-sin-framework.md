# 0001. Vite sin framework, publicado en GitHub Pages

- **Fecha:** 2026-12-30
- **Estado:** Aceptada

## Contexto

Hilo tiene cuatro pantallas y una sola usuaria. Debe ser gratis, fácil de personalizar y no depender de ninguna herramienta para seguir funcionando.

## Decisión

HTML, CSS y JavaScript con Vite, una página por sección, publicado en GitHub Pages desde un repositorio público que solo contiene código.

## Alternativas descartadas

| Alternativa            | Por qué no                                                   |
| ---------------------- | ------------------------------------------------------------ |
| React u otro framework | Más piezas que aprender y mantener para cuatro pantallas     |
| Repositorio privado    | GitHub Pages gratis solo publica desde repositorios públicos |

## Consecuencias

- **A favor:** todos los colores se cambian en un archivo y el sitio carga rápido.
- **En contra:** el código que comparten las páginas se organiza a mano.
- **Qué cambiaría esta decisión:** que las pantallas compartan tanto estado que actualizarlas a mano cause errores.
