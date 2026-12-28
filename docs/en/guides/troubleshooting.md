---
title: Troubleshooting
summary: Common symptoms and what to do.
order: 100
---

## `ERR_PACKAGE_PATH_NOT_EXPORTED`

The code loads the package with `require`. Use `import`.

## The same message is processed twice

Check that the unique index exists. See [Create the indexes](page:guides/create-indexes). Delivery is at least once, so keep the handler idempotent.

## Wrong indexes on a model

Two roles share a `modelName`, or the model was registered with that name before. Use different names.

## Events go to the wrong queue

Two publishers share a collection. Give each one its own `modelName`.

## My other Mongoose connections closed

By default `disconnect()` calls `mongoose.disconnect()`, which closes every connection of the Mongoose instance. Set `mongo.keepOtherConnections: true` to close only the default connection.

## `[ResilientMQ:Mongoose] Environment not initialized; call setEnvironment() first`

Call `setEnvironment()` before `consume()` or `publish()`.

For consumer and publisher problems, see the [core troubleshooting](https://github.com/resilientmq/core/blob/master/docs/en/guides/troubleshooting.md).
