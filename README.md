# Hilo

Panel personal de dinero, fechas y proyectos.

[![CI](https://github.com/paulina-rc/hilo/actions/workflows/ci.yml/badge.svg)](https://github.com/paulina-rc/hilo/actions/workflows/ci.yml)

## Qué resuelve

Reúne en un solo lugar los gastos e ingresos, los pagos que se repiten y el avance de varios proyectos a la vez. Es para una sola persona y se usa en laptop y celular.

El código es público; los datos no. Aquí no entra ningún monto, clave ni dato personal.

## Tecnologías

| Parte       | Tecnología                               |
| ----------- | ---------------------------------------- |
| Frontend    | HTML, CSS y JavaScript con Vite          |
| Datos       | Supabase (PostgreSQL e inicio de sesión) |
| Publicación | GitHub Pages con GitHub Actions          |

## Inicio rápido

```bash
git clone git@github.com:paulina-rc/hilo.git
cd hilo
npm ci
npm run dev
```

| Comando                | Qué hace                                       |
| ---------------------- | ---------------------------------------------- |
| `npm run dev`          | Servidor local con recarga automática          |
| `npm run build`        | Compila el sitio en `dist/`                    |
| `npm run preview`      | Sirve `dist/` para revisarlo antes de publicar |
| `npm run format:check` | Revisa el formato (lo mismo que CI)            |
| `npm run lint`         | Revisa errores de código (lo mismo que CI)     |

## Cambiar el aspecto

Colores, letra y medidas están en `src/css/tokens.css`. Un cambio ahí se ve en todo el panel, en modo claro y oscuro.

## Documentación

El índice está en [docs/README.md](docs/README.md). Para el orden de trabajo, ver [CONTRIBUTING.md](CONTRIBUTING.md).

## Autoría

Desarrollado por [Paulina Rojas](https://github.com/paulina-rc). Todos los derechos reservados.
