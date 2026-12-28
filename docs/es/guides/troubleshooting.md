---
title: Solución de problemas
summary: Síntomas habituales y qué hacer.
order: 100
---

## `ERR_PACKAGE_PATH_NOT_EXPORTED`

El código carga el paquete con `require`. Usa `import`.

## El mismo mensaje se procesa dos veces

Comprueba que existe el índice único. Consulta [Crear los índices](page:guides/create-indexes). La entrega es al menos una vez, así que mantén el manejador idempotente.

## Índices incorrectos en un modelo

Dos roles comparten un `modelName`, o ya se había registrado un modelo con ese nombre. Usa nombres distintos.

## Los eventos van a la cola equivocada

Dos publicadores comparten una colección. Da a cada uno su propio `modelName`.

## Se han cerrado mis otras conexiones de Mongoose

Por defecto, `disconnect()` llama a `mongoose.disconnect()`, que cierra todas las conexiones de la instancia de Mongoose. Indica `mongo.keepOtherConnections: true` para cerrar solo la conexión por defecto.

## `[ResilientMQ:Mongoose] Environment not initialized; call setEnvironment() first`

Llama a `setEnvironment()` antes de `consume()` o `publish()`.

Para problemas del consumidor y del publicador, consulta la [solución de problemas del núcleo](https://github.com/resilientmq/core/blob/master/docs/es/guides/troubleshooting.md).
