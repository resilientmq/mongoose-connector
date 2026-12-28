---
title: Usar la fachada funcional
summary: Una configuración global en lugar de un objeto conector.
order: 40
---

```ts
import {consume, disconnect, publish, setEnvironment} from '@resilientmq/mongoose-connector';

export async function run(): Promise<void> {
    await setEnvironment({
        mongo: {uri: 'mongodb://localhost:27017/shop'},
        rabbit: {
            consumer: {
                connection: 'amqp://localhost',
                consumeQueue: {queue: 'orders'},
                eventsToProcess: [{type: 'order.created', handler: async () => {}}]
            },
            publisher: {connection: 'amqp://localhost', queue: 'orders'}
        }
    });
    await consume();
    await publish({messageId: 'order-1', type: 'order.created', payload: {}});
    await disconnect();
}
```

`setEnvironment()` se conecta a MongoDB. Si se llama otra vez, antes desconecta el conector anterior. Las demás funciones lanzan un error si se llaman antes.
