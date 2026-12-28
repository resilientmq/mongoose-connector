---
title: Usar tu propio modelo y serializador
summary: Guardar los eventos con la forma que necesita tu aplicación.
order: 20
---

Un modelo propio necesita los campos de lease del [modelo de datos](page:reference/data-model) y un índice único. Un serializador propio traduce tus campos.

Este publicador guarda el id como `eventId` y el estado como `state`.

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

## Reglas

- `getStatusField()` da el nombre del campo del estado.
- Define `getIdentityFilter()` cuando el id no esté en `messageId`.
- Traduce `type`, `routingKey` y `properties`. El outbox publica lo que devuelve `fromStorageFormat()`, en la publicación directa y en la pasada de pendientes, así que un campo que omitas se pierde.
- `fromStorageFormat()` recibe un documento de Mongoose hidratado.
- Conserva los nombres de los campos de lease. El almacén los lee y escribe directamente.
- Un modelo de consumidor necesita un índice único sobre `serviceId` y tu id. Uno de publicador, sobre tu id.
- Conserva `timestamps`. El outbox ordena por `createdAt`.

`consumer` y `publisher` tienen su propio `model`, `modelName` y `serializer`. Con `model`, se ignora `modelName`.
