---
title: Upgrade
summary: Versions of the connector and how to move to 3.x.
order: 50
---

The major version of the connector follows the major version of core.

| Connector | `@resilientmq/core` |
|---|---|
| 1.x | `^1.2.12` |
| 2.x | `^2.3.1` |
| 3.x | `^3.0.0` |

Connector 1 stores events with identity checks. Core 1 passes no service identity or lease to a store, so competing replicas cannot safely share the same event after a failure. Connector 2 adds idempotent insert and bulk updates, and is still without fencing.

To move to 3.x:

1. Deploy the new fields and indexes before the new code. The default inbox index is now unique on `{serviceId, messageId}`. Mongoose does not remove an older unique index on `messageId`: check and drop it in your deployment.
2. With custom models, add the lease fields of the [data model](page:reference/data-model).
3. Upgrade `@resilientmq/core` and the connector together. See the [core upgrade guide](https://github.com/resilientmq/core/blob/master/docs/en/guides/upgrade-from-v2.md).
