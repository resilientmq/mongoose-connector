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
