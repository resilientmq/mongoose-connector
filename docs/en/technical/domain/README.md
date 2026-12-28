---
id: DOM
status: draft
origin: code
sourceOfTruth: code
---

# Domain model

What the connector adds to the model of the core: the documents it keeps. Terms are defined in the [glossary](./glossary.md).

![Domain model](./domain-model.svg)

## Inbox document

![States of an inbox document](./entity-states/inbox.svg)

`RECEIVED` only appears in a document saved without a claim.

## Outbox document

![States of an outbox document](./entity-states/outbox.svg)

## Business rules

| ID | Rule | Entities | Source |
| --- | --- | --- | --- |
| RN-001 | An inbox document is unique by `serviceId` and `messageId`; an outbox document by `messageId` | Inbox document, Outbox document | `src/setup/event-model.ts:90` |
| RN-002 | A claim is one `findOneAndUpdate` that writes a new token | Lease | `src/store/generic-store.ts:102` |
| RN-003 | An inbox transition applies only to a `PROCESSING` document with the same `serviceId`, `instanceId` and `fencingToken` | Inbox document | `src/store/generic-store.ts:160` |
| RN-004 | An outbox transition applies only to a `PUBLISHING` document with the same owner and token | Outbox document | `src/store/generic-store.ts:301` |
| RN-005 | A transition clears the lease fields | Lease | `src/store/generic-store.ts:171` |
| RN-006 | A duplicate key error means that the event already exists | Event document | `src/store/generic-store.ts:38` |
