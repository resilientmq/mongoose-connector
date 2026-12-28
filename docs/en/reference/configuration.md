---
title: Configuration
summary: The options of MongooseConnector.
order: 20
---

| Option | Required | Default | Description |
|---|---|---|---|
| `mongo.uri` | yes | | MongoDB URI |
| `mongo.options` | no | | Mongoose `ConnectOptions` |
| `mongo.keepOtherConnections` | no | `false` | Makes `disconnect()` close only the default connection, not the ones your application created |
| `rabbit` | yes | | Holds the two runtimes |
| `rabbit.consumer` | no | | Options of the core consumer without `store`, plus the three below |
| `rabbit.publisher` | no | | Options of the core publisher without `store`, plus the three below |
| `rabbit.*.model` | no | | Your Mongoose model |
| `rabbit.*.modelName` | no | `consumer_event_log`, `publisher_event_log` | Name of the default model |
| `rabbit.*.serializer` | no | `DefaultEventSerializer` | Serializer for the model |
| `logLevel` | no | core default `none` | `none`, `error`, `warn`, `info` or `debug` |

The core options are in the core reference for the [consumer](https://github.com/resilientmq/core/blob/master/docs/en/reference/consumer.md) and the [publisher](https://github.com/resilientmq/core/blob/master/docs/en/reference/publisher.md).

A method that needs a runtime that is not configured throws `Consumer configuration is not available` or `Publisher configuration is not available`.
