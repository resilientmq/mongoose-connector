---
title: Installation
summary: What your application needs and how to install, update and remove the connector.
order: 10
---

## Requirements

| What | Notes |
|---|---|
| Node.js 20.19 or later | |
| `@resilientmq/core` 3.x | Peer dependency |
| `mongoose` 8 or 9 | Peer dependency |
| MongoDB | The tests run on MongoDB 8.0 |
| RabbitMQ | For the consumer and the publisher |

The package is an ES module only. Use `import`. `require('@resilientmq/mongoose-connector')` fails with `ERR_PACKAGE_PATH_NOT_EXPORTED`.

## Install

```bash
npm install @resilientmq/core@^3 mongoose @resilientmq/mongoose-connector@^3
```

**Expected result:** `import {MongooseConnector} from '@resilientmq/mongoose-connector'` resolves.

## Update

```bash
npm install @resilientmq/mongoose-connector@^3
```

See [Upgrade](page:guides/upgrade) to change the major version.

## Remove

```bash
npm uninstall @resilientmq/mongoose-connector
```

The collections stay in MongoDB. Drop them yourself if you no longer need them.
