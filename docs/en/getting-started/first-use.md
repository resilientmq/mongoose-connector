---
title: First use
summary: Consume and publish one message with a stored inbox and outbox.
order: 20
---

Start RabbitMQ and MongoDB, then run this program as an ES module.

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

**Expected result:** the program prints `order { orderId: 'order-1' }` and exits.

The connector created two collections, `consumer_event_logs` and `publisher_event_logs`. The publisher saved the event, claimed it, published it and marked it `PUBLISHED`. The consumer claimed it in the inbox and marked it `DONE`.

> [!NOTE]
> On a new database, create the indexes before the first message. See [Create the indexes](page:guides/create-indexes).
