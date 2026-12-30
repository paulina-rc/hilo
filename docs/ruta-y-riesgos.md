# Ruta y riesgos de la versión 1

Este documento dice en qué orden se construye Hilo y qué se hace si algo sale mal.

## Ruta

Se construye en 7 ramas, en este orden. Cada una se une a `main` con un pull request.

| Paso | Rama                    | Qué entrega                                                               | Versión  |
| ---- | ----------------------- | ------------------------------------------------------------------------- | -------- |
| 0    | `feat/base`             | Ícono, colores, menú, modo claro y oscuro, y páginas vacías               | —        |
| 1    | `feat/auth-and-data`    | Tablas, reglas de acceso, pantalla Entrar y respaldo                      | —        |
| 2    | `feat/money`            | Anotar, sobres, pasar dinero, deshacer y pantalla Dinero                  | `v0.1.0` |
| 3    | `feat/calendar`         | Pagos recurrentes y Calendario                                            | `v0.2.0` |
| 4    | `feat/projects`         | Proyectos activos con los datos de cada repositorio, y tarjetas en Inicio | `v0.3.0` |
| 5    | `feat/projects-history` | Realizados, historial, mejoras y retomar para la próxima versión          | `v0.4.0` |
| 6    | `feat/google-calendar`  | Eventos de Google Calendar, solo para ver                                 | `v1.0.0` |

La etiqueta de cada versión se crea en `main` después de unir su rama. Desde la `v0.1.0` el panel se usa a diario.

## Cuándo está terminada una rama

- Pasa las revisiones de formato, errores y compilación.
- Se probó en laptop y en el iPhone, en modo claro y oscuro.
- Se probó solo con teclado.
- La documentación y el estado del proyecto están al día.

## Riesgos

| Riesgo                                               | Respuesta                                                                   |
| ---------------------------------------------------- | --------------------------------------------------------------------------- |
| Una regla mal escrita deja ver datos                 | Probar cada tabla sin sesión y con otra cuenta antes de meter montos reales |
| Supabase gratis pausa el proyecto con poca actividad | Usarlo a diario, más la tarea `keep-alive-supabase.yml`                     |
| El plan gratis no trae respaldos                     | Copia semanal fuera de este repositorio y prueba de restauración            |
| Un dato personal llega al repositorio público        | Los datos viven solo en la base; se revisa cada `git diff` antes del commit |
| El proyecto crece y nunca se termina                 | Nada nuevo entra antes de la `v0.1.0`                                       |
