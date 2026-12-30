# Requerimientos de la versión 1

- **Códigos:** RF es un requerimiento funcional (lo que el sistema hace) y RNF, uno no funcional (cómo debe funcionar); el número solo lo identifica.
- **Prioridades:** «Debe» es obligatorio para publicar la 1.0.0 y «Debería» es importante pero no la frena; los RNF no llevan prioridad.

## Funcionales

| Código | Requerimiento                  | Prioridad | Se cumple cuando                                                                          | Rama                    |
| ------ | ------------------------------ | --------- | ----------------------------------------------------------------------------------------- | ----------------------- |
| RF-01  | Entrar con correo y contraseña | Debe      | Sin sesión solo se ve la pantalla Entrar, y otra persona no puede registrarse             | `feat/auth-and-data`    |
| RF-02  | Anotar un gasto o ingreso      | Debe      | Se guarda desde Inicio con monto, categoría y lugar, y el saldo cambia de inmediato       | `feat/money`            |
| RF-03  | Pasar dinero                   | Debe      | Funciona entre la cuenta principal y cualquier sobre, y el total no cambia                | `feat/money`            |
| RF-04  | Deshacer                       | Debe      | El último movimiento se revierte y los saldos vuelven a como estaban                      | `feat/money`            |
| RF-05  | Administrar sobres             | Debe      | Se crean, se editan y se escoge cuáles salen en Inicio                                    | `feat/money`            |
| RF-06  | Ver el resumen del mes         | Debe      | Entró, gasté y quedó coinciden con la suma de los movimientos                             | `feat/money`            |
| RF-07  | Llevar pagos recurrentes       | Debe      | Pagar uno crea el movimiento y deja lista la próxima fecha                                | `feat/calendar`         |
| RF-08  | Ver el calendario              | Debe      | Muestra pagos, sobres y fechas de proyectos con su color                                  | `feat/calendar`         |
| RF-09  | Seguir un proyecto activo      | Debe      | Fases, ruta, requerimientos, documentos, riesgos y commits coinciden con su repositorio   | `feat/projects`         |
| RF-10  | Ver proyectos en Inicio        | Debe      | Salen hasta tres, y una tarea marcada ahí también queda marcada en Proyectos              | `feat/projects`         |
| RF-11  | Guardar el historial           | Debe      | Un proyecto realizado muestra todas sus versiones y qué trajo cada una                    | `feat/projects-history` |
| RF-12  | Anotar mejoras                 | Debe      | Cada una se guarda como mejora, corrección o cambio grande                                | `feat/projects-history` |
| RF-13  | Retomar un proyecto            | Debe      | Vuelve a Activos con el número de la próxima versión, y las mejoras escogidas son su ruta | `feat/projects-history` |
| RF-14  | Poner en pausa                 | Debería   | Sale de Activos y al volver conserva su ruta                                              | `feat/projects-history` |
| RF-15  | Ver Google Calendar            | Debe      | Un evento nuevo en Google aparece en el panel                                             | `feat/google-calendar`  |

## No funcionales

| Código | Requerimiento       | Se cumple cuando                                                                 |
| ------ | ------------------- | -------------------------------------------------------------------------------- |
| RNF-01 | Laptop y celular    | Lo anotado en el iPhone aparece en la laptop al abrirla                          |
| RNF-02 | Modo claro y oscuro | El panel recuerda el modo en cada dispositivo                                    |
| RNF-03 | Datos protegidos    | Sin sesión, y con otra cuenta, ninguna tabla devuelve filas                      |
| RNF-04 | Respaldo            | Una copia restaurada de prueba tiene los mismos movimientos                      |
| RNF-05 | Ícono en el iPhone  | Se agrega desde Safari, muestra el ícono y el nombre, y abre a pantalla completa |
| RNF-06 | Accesibilidad       | Todo se usa con teclado y el texto cumple el contraste AA en los dos modos       |
