---
title: Use the functional facade
summary: One global configuration instead of a connector object.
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

`setEnvironment()` connects to MongoDB. Calling it again disconnects the previous connector first. The other functions throw before it is called.
