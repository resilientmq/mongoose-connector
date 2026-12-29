---
title: Data model
summary: Fields, indexes and statuses of the default models.
order: 30
---

The default collections are `consumer_event_logs` and `publisher_event_logs`, the Mongoose plural of the model names.

## Fields

| Field | Type | Notes |
|---|---|---|
| `messageId` | String | Required |
| `type` | String | |
| `payload` | Mixed | Required |
| `status` | String | Indexed |
| `routingKey` | String | |
| `properties` | Mixed | AMQP properties |
| `serviceId` | String | |
| `instanceId` | String | |
| `fencingToken` | String | |
| `leaseExpiresAt` | Date | |
| `attempt` | Number | Default 0. Inbox: delivery attempt. Outbox: number of claims |
| `lastAttemptAt` | Date | |
| `completedAt` | Date | Inbox |
| `nextAttemptAt` | Date | Outbox |
| `publishedAt` | Date | Outbox |
| `errorName` | String | Up to 256 characters |
| `errorMessage` | String | Up to 8192 characters |
| `errorStack` | String | Up to 32768 characters |
| `createdAt`, `updatedAt` | Date | Set by Mongoose |

The models use `versionKey: false` and `minimize: false`.

## Payloads

The default serializer stores a payload so that publishing it from the outbox sends the same JSON as publishing the event directly.

| In the payload | Stored and read back as |
|---|---|
| `Buffer`, `Date` | The same type |
| An object with a `toJSON()` method, such as a Mongoose document or a `URL` | The result of `toJSON()` |
| A typed array other than `Buffer`, such as `Uint8Array` | An object keyed by index |
| A property set to `undefined` | Left out. In an array it is `null` |

A `Map` is the exception: its entries are stored, while a direct publication sends `{}`. Convert it to an object or an array before publishing.

A custom serializer receives the payload as published and returns it as it chooses. Without a conversion, a stored `Buffer` comes back from MongoDB as a BSON `Binary`, which publishes as a base64 string.

## Indexes

| Index | Role |
|---|---|
| `{serviceId: 1, messageId: 1}` unique | Inbox |
| `{messageId: 1}` unique | Outbox |
| `{status: 1}` | Both |
| `{status: 1, nextAttemptAt: 1, leaseExpiresAt: 1, createdAt: 1}` | Both |
| `{serviceId: 1, status: 1, leaseExpiresAt: 1}` | Both |

## Statuses

Inbox: `PROCESSING`, `DONE`, `RETRY`, `ERROR`, and `RECEIVED` for events saved without a claim. Outbox: `PENDING_PUBLICATION`, `PUBLISHING`, `PUBLISHED`, `PUBLICATION_ERROR`.
