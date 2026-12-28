---
title: Compatibilidad
summary: Versiones admitidas y líneas de publicación.
order: 50
---

| Qué | Versiones |
|---|---|
| Node.js | `>=20.19`. La integración continua ejecuta 20.19, 22 y 24 |
| `@resilientmq/core` | `^3.0.0` |
| `mongoose` | `>=8 <10`. La integración continua prueba con 8.24.4 y 9.9.4 |
| MongoDB | La integración continua ejecuta 8.0 |
| Formato de módulo | Módulos ES con declaraciones de TypeScript |

| Rama | Línea del paquete | Propósito |
|---|---|---|
| `release/core-1.x` | 1.x | Contrato de core 1 |
| `release/core-2.x` | 2.x | Contrato de core 2 |
| `release/core-3.x` | 3.x | Leases y fencing |

La dependencia par rechaza otras versiones del núcleo a propósito. No amplíes el rango: los contratos antiguos dan menos garantías. Actualiza una versión mayor cada vez. Consulta [Actualizar](page:guides/upgrade).
