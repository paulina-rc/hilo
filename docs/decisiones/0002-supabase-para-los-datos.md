# 0002. Supabase para los datos y el inicio de sesión

- **Fecha:** 2026-12-30
- **Estado:** Aceptada

## Contexto

Lo que se anota en el celular debe aparecer en la laptop, y nadie más puede verlo. La página es pública, así que la protección no puede estar en ella.

## Decisión

Supabase en el plan gratis: base PostgreSQL, una sola cuenta con el registro cerrado y reglas RLS en todas las tablas.

## Alternativas descartadas

| Alternativa             | Por qué no                                  |
| ----------------------- | ------------------------------------------- |
| Guardar en el navegador | Los datos no pasan de un dispositivo a otro |
| API propia              | Exige un servidor que mantener y pagar      |

## Consecuencias

- **A favor:** los datos se pueden exportar completos porque es PostgreSQL normal.
- **En contra:** sin respaldos automáticos y con pausa por poca actividad.
- **Qué cambiaría esta decisión:** que el plan gratis deje de alcanzar.
