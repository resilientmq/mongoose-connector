---
title: How events are stored
summary: Identities, leases, fencing and recovery in MongoDB.
order: 10
---

## Identity

| Store | Unique key | Owner of an active claim |
|---|---|---|
| Inbox | `serviceId`, `messageId` | `instanceId`, `fencingToken`, `leaseExpiresAt` |
| Outbox | `messageId` | `serviceId`, `instanceId`, `fencingToken`, `leaseExpiresAt` |

The core sends the store a hash of the configured `serviceId` and queue. So two services can process the same message independently.

The unique index makes claims safe. A second insert fails with the duplicate key error `11000`, which the store handles. Without the index, two replicas can create two documents for one event.

## Inbox

A claim is one `findOneAndUpdate` with upsert. It inserts a new event as `PROCESSING`, or takes an event that is `RECEIVED`, `RETRY`, or `PROCESSING` with an expired lease. A `DONE` or `ERROR` event returns `completed`. A live lease returns `busy`. A transition applies only when `serviceId`, `instanceId` and `fencingToken` match.

## Outbox

The first content saved under a `messageId` wins. Publishing it again while it is pending sends the stored event, also in the direct publication.

A claim changes an event to `PUBLISHING`. It can take `PENDING_PUBLICATION` and `PUBLICATION_ERROR` events whose `nextAttemptAt` has passed, and `PUBLISHING` events with an expired lease. A pass claims one document at a time, oldest first by `nextAttemptAt` and `createdAt`.

A confirm moves the event to `PUBLISHED`. A failure moves it to `PUBLICATION_ERROR` with the next attempt time.

> [!WARNING]
> The pending pass does not filter by service. Publishers that send to different destinations must use different collections. Set a different `modelName` for each one.

## Recovery

An expired lease is taken only when something asks for it: a new delivery, or a new pending pass. Nothing scans for old leases in the background.

The application owns the data: nothing deletes old events. Add your own cleanup if you need it.
