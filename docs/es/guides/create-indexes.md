---
title: Crear los índices
summary: Asegurar que los índices únicos existen antes del primer mensaje.
order: 30
---

Mongoose construye en segundo plano los índices de un modelo nuevo. En una base de datos nueva, un mensaje puede llegar antes de que exista el índice único. Espera a `init()` antes de arrancar.

```ts
import mongoose from 'mongoose';
import {getEventModel} from '@resilientmq/mongoose-connector';

export async function createIndexes(): Promise<void> {
    await getEventModel('consumer_event_log', undefined, mongoose, 'consumer').init();
    await getEventModel('publisher_event_log', undefined, mongoose, 'publisher').init();
}
```

Llámalo después de `connector.connect()` y antes de `startConsumer()`. Usa tus valores de `modelName` si los has puesto.

Si `autoIndex` está desactivado en tu aplicación, crea los índices en el despliegue. Están en el [modelo de datos](page:reference/data-model).

> [!IMPORTANT]
> Un nombre de modelo se registra una sola vez. No pongas el mismo `modelName` al consumidor y al publicador: el segundo reutiliza el modelo y los índices del primero.
