---
title: Errors
summary: The errors that the connector throws.
order: 40
---

| Message | When |
|---|---|
| `[ResilientMQ:Mongoose] Consumer configuration is not available` | `createConsumer()` or `startConsumer()` without `rabbit.consumer` |
| `[ResilientMQ:Mongoose] Publisher configuration is not available` | `createPublisher()` or `publish()` without `rabbit.publisher` |
| `[ResilientMQ:Mongoose] Environment not initialized; call setEnvironment() first` | A facade function before `setEnvironment()` |
| `Inbox claim could not stabilize after concurrent deletion` | The event was deleted over and over during a claim |

Mongoose and MongoDB errors pass through. A duplicate key error (`11000`) is handled: `saveEventIfNotExists` returns `false`. A new event with a `null` payload fails validation when the publisher saves it.

Errors of the consumer and the publisher are in the [core errors reference](https://github.com/resilientmq/core/blob/master/docs/en/reference/errors.md).
