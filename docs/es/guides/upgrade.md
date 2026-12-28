---
title: Actualizar
summary: Versiones del conector y cómo pasar a 3.x.
order: 50
---

La versión mayor del conector sigue a la versión mayor del núcleo.

| Conector | `@resilientmq/core` |
|---|---|
| 1.x | `^1.2.12` |
| 2.x | `^2.3.1` |
| 3.x | `^3.0.0` |

El conector 1 guarda los eventos comprobando su identidad. Core 1 no pasa al almacén identidad de servicio ni lease, así que las réplicas que compiten no pueden compartir con seguridad un evento tras un fallo. El conector 2 añade inserción idempotente y actualizaciones en bloque, y sigue sin fencing.

Para pasar a 3.x:

1. Despliega los campos e índices nuevos antes que el código nuevo. El índice por defecto del inbox ahora es único sobre `{serviceId, messageId}`. Mongoose no elimina un índice único antiguo sobre `messageId`: compruébalo y bórralo en tu despliegue.
2. Con modelos propios, añade los campos de lease del [modelo de datos](page:reference/data-model).
3. Actualiza a la vez `@resilientmq/core` y el conector. Consulta la [guía de actualización del núcleo](https://github.com/resilientmq/core/blob/master/docs/es/guides/upgrade-from-v2.md).
