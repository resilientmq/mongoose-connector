---
title: Primer uso
summary: Consumir y publicar un mensaje con inbox y outbox guardados.
order: 20
---

Arranca RabbitMQ y MongoDB y ejecuta este programa como módulo ES.

```ts
import {randomUUID} from 'node:crypto';
import {MongooseConnector} from '@resilientmq/mongoose-connector';

const amqp = process.env.AMQP_URL ?? 'amqp://guest:guest@localhost:5672';

let finished = (): void => {};
const done = new Promise<void>(resolve => { finished = resolve; });

const connector = new MongooseConnector({
    mongo: {uri: process.env.MONGODB_URL ?? 'mongodb://localhost:27017/shop'},
    rabbit: {
        consumer: {
            connection: amqp,
            serviceId: 'billing',
            consumeQueue: {queue: 'mongo.orders', options: {durable: true}},
            retryQueue: {queue: 'mongo.orders.retry', ttlMs: 5_000, maxAttempts: 3, options: {durable: true}},
            deadLetterQueue: {queue: 'mongo.orders.dead', options: {durable: true}},
            eventsToProcess: [{
                type: 'order.created',
                handler: async event => {
                    console.log('order', event.payload);
                    finished();
                }
            }]
        },
        publisher: {connection: amqp, serviceId: 'checkout', queue: 'mongo.orders'}
    }
});

await connector.startConsumer();
await connector.publish({messageId: randomUUID(), type: 'order.created', payload: {orderId: 'order-1'}});
await done;
await connector.disconnect();
```

**Resultado esperado:** el programa imprime `order { orderId: 'order-1' }` y termina.

El conector creó dos colecciones, `consumer_event_logs` y `publisher_event_logs`. El publicador guardó el evento, lo reclamó, lo publicó y lo marcó `PUBLISHED`. El consumidor lo reclamó en el inbox y lo marcó `DONE`.

> [!NOTE]
> En una base de datos nueva, crea los índices antes del primer mensaje. Consulta [Crear los índices](page:guides/create-indexes).
