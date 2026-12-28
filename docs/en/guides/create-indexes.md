---
title: Create the indexes
summary: Make sure the unique indexes exist before the first message.
order: 30
---

Mongoose builds the indexes of a new model in the background. On a new database, a message can arrive before the unique index exists. Wait for `init()` before you start.

```ts
import mongoose from 'mongoose';
import {getEventModel} from '@resilientmq/mongoose-connector';

export async function createIndexes(): Promise<void> {
    await getEventModel('consumer_event_log', undefined, mongoose, 'consumer').init();
    await getEventModel('publisher_event_log', undefined, mongoose, 'publisher').init();
}
```

Call it after `connector.connect()` and before `startConsumer()`. Use your `modelName` values when you set them.

If `autoIndex` is off in your application, create the indexes in your deployment. They are listed in the [data model](page:reference/data-model).

> [!IMPORTANT]
> A model name is registered once. Do not give the consumer and the publisher the same `modelName`: the second one reuses the model and the indexes of the first.
