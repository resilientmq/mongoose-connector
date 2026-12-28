---
title: Choose a connector
summary: Differences between the Mongoose connector and the Prisma connector.
order: 10
---

Both implement the same store contracts of `@resilientmq/core` 3. Choose by the database you already use.

| | Mongoose connector | Prisma connector |
|---|---|---|
| Databases | MongoDB | PostgreSQL, MySQL, MariaDB, SQLite |
| Entry point | `MongooseConnector` creates the consumer and the publisher | A factory creates stores that you pass to the core classes |
| Database connection | Opened and closed by the connector | Owned by your application |
| Schema | Models built at run time, indexes by Mongoose | Models added to `schema.prisma` and migrated |
| Separation of applications | `modelName` (collections) | `namespace` (a column) |
| Your own storage shape | Custom `model` and `serializer` | Table names and delegate names |
| Stored metrics | No | Optional table |
| Payload types | BSON keeps `Date` values | JSON: a `Date` comes back as a string |
| Version | 3.x | 0.1.x |

To use another database, [write an event store](https://github.com/resilientmq/core/blob/master/docs/en/guides/write-an-event-store.md).
