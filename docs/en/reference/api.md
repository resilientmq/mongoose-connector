---
title: API
summary: Every export of the package.
order: 10
---

## `MongooseConnector`

`new MongooseConnector(config, mongoConnection?)`. It opens nothing. `mongoConnection` defaults to `MongoConnection.getInstance()`. With `logLevel`, it calls `setLogLevel` of core.

| Method | What it does |
|---|---|
| `connect()` | Connects Mongoose, unless it is already connected |
| `createConsumer()` | Creates the `ResilientConsumer` once. It does not connect |
| `startConsumer()` | `connect()`, then creates and starts the consumer |
| `createPublisher()` | Creates the `ResilientEventPublisher` once. It does not connect |
| `publish(event, {storeOnly?})` | `connect()`, then publishes with that publisher |
| `disconnect()` | Stops the consumer and the publisher, then disconnects Mongoose |

If Mongoose is already connected, `connect()` uses that connection and ignores `mongo.uri`.

## Functions

| Export | What it does |
|---|---|
| `setEnvironment(config)` | Sets the global configuration and connects MongoDB |
| `consume()` | Starts the consumer. Returns it |
| `publish(event, options?)` | Publishes through the global connector |
| `disconnect()` | Stops and clears the global connector |
| `getEventModel(name, customModel?, client?, role?)` | Returns `customModel`, or the registered model of `name`, or a new default one. `client` defaults to `mongoose`, `role` to `'publisher'` |
| `getSerializer()` | Returns `DefaultEventSerializer` |

## Classes and values

| Export | What it is |
|---|---|
| `Environment` | Static registry behind the functions: `setConfig`, `get`, `getConnector`, `reset` |
| `GenericMongooseStore` | `new GenericMongooseStore(model, serializer?)`, the store |
| `StandardEventSerializer` | The default serializer class |
| `DefaultEventSerializer` | A shared instance of it |
| `MongoConnection` | Connection manager: `getInstance()`, `connect(uri, options?)`, `disconnect({keepOtherConnections?})`, `status`, `client`. `new MongoConnection(mongoose)` accepts another instance |

## `GenericMongooseStore`

It implements `ConsumerEventStore` and `DistributedPublisherEventStore`. Besides those methods it has `getPendingEvents(status, limit = 100)`, `getEventsByStatus(status)` and `batchUpdateEventStatus(updates)`. See the [event store reference](https://github.com/resilientmq/core/blob/master/docs/en/reference/event-store.md) of core.

## Types

`MongooseConnectorConfig`, `MongooseConsumerConfig`, `MongoosePublisherConfig`, `MongooseStoreOptions`, `EventSerializer`, `StoredEventDocument`, `MongooseEventDocument`, `MongooseStoreRole`.

`EventSerializer` has `toStorageFormat(event)`, `fromStorageFormat(document)`, `getStatusField()` and the optional `getIdentityFilter(event)`.
