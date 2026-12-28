---
title: ResilientMQ Mongoose connector
summary: What the connector does and where to start.
order: 1
---

`@resilientmq/mongoose-connector` stores the inbox and the outbox of [`@resilientmq/core`](https://github.com/resilientmq/core) in MongoDB, through Mongoose. It is part of ResilientMQ and has an MIT license.

It gives you:

- `MongooseConnector`, which creates the consumer and the publisher with their stores and shares one MongoDB connection.
- `GenericMongooseStore`, the store that implements the atomic claims, leases and fencing tokens of core 3.
- Default models with their indexes, or your own model and serializer.

Delivery is at least once. RabbitMQ and MongoDB share no transaction, so make your handlers idempotent.

## Where to go

- [Installation](page:getting-started/installation) and [First use](page:getting-started/first-use).
- [How events are stored](page:concepts/persistence).
- [Choose a connector](page:guides/choose-a-connector).
- [API](page:reference/api) and [Data model](page:reference/data-model).
