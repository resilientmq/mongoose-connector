---
title: Use your own model and serializer
summary: Store events in the shape your application needs.
order: 20
---

A custom model needs the lease fields of the [data model](page:reference/data-model) and a unique index. A custom serializer maps your fields.

This publisher stores the id as `eventId` and the status as `state`.

```ts
import mongoose, {Schema} from 'mongoose';
import type {EventMessage} from '@resilientmq/core';
import {MongooseConnector, type EventSerializer} from '@resilientmq/mongoose-connector';

const schema = new Schema({
    eventId: {type: String, required: true},
    kind: String,
    body: Schema.Types.Mixed,
    state: String,
    routingKey: String,
    amqp: Schema.Types.Mixed,
    serviceId: String,
    instanceId: String,
    fencingToken: String,
    leaseExpiresAt: Date,
    attempt: {type: Number, default: 0},
    lastAttemptAt: Date,
    completedAt: Date,
    nextAttemptAt: Date,
    publishedAt: Date,
    errorName: String,
    errorMessage: String,
    errorStack: String
}, {timestamps: true, minimize: false});
schema.index({eventId: 1}, {unique: true});
schema.index({state: 1, nextAttemptAt: 1, leaseExpiresAt: 1, createdAt: 1});

export const OutboxModel = mongoose.model('OrderOutbox', schema);

export const serializer: EventSerializer = {
    toStorageFormat: (event: EventMessage) => ({
        eventId: event.messageId,
        kind: event.type ?? null,
        body: event.payload,
        state: event.status ?? null,
        routingKey: event.routingKey ?? null,
        amqp: event.properties ?? null
    }),
    fromStorageFormat: document => {
        const event: EventMessage = {messageId: String(document.eventId), payload: document.body};
        if (typeof document.kind === 'string') event.type = document.kind;
        if (typeof document.state === 'string') event.status = document.state;
        if (typeof document.routingKey === 'string') event.routingKey = document.routingKey;
        if (document.amqp) event.properties = document.amqp as NonNullable<EventMessage['properties']>;
        return event;
    },
    getStatusField: () => 'state',
    getIdentityFilter: event => ({eventId: event.messageId})
};

export const connector = new MongooseConnector({
    mongo: {uri: process.env.MONGODB_URL ?? 'mongodb://localhost:27017/shop'},
    rabbit: {
        publisher: {
            connection: process.env.AMQP_URL ?? 'amqp://guest:guest@localhost:5672',
            queue: 'mongo.orders',
            model: OutboxModel,
            serializer
        }
    }
});
```

## Rules

- `getStatusField()` names the field of the status.
- Define `getIdentityFilter()` when the id is not in `messageId`.
- Map `type`, `routingKey` and `properties`. The outbox publishes what `fromStorageFormat()` returns, in the direct publication and in the pending pass, so a field you drop is lost.
- `fromStorageFormat()` receives a hydrated Mongoose document.
- Keep the lease field names. The store reads and writes them directly.
- A consumer model needs a unique index on `serviceId` and your id. A publisher model needs a unique index on your id.
- Keep `timestamps`. The outbox orders by `createdAt`.

`consumer` and `publisher` have their own `model`, `modelName` and `serializer`. With a `model`, `modelName` is ignored.
