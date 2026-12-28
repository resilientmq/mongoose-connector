---
id: DEC-003
status: draft
origin: code
sourceOfTruth: code
---

# DEC-003 The connector closes the Mongoose client

## Context

Mongoose keeps a global client that the application can also use.

## Decision

`disconnect()` calls `mongoose.disconnect()` by default. With `mongo.keepOtherConnections` it closes only the default connection. If Mongoose is already connected, the connector uses that connection and ignores `mongo.uri`.

## Consequences

- By default, other connections of the application are closed too.
- A default connection that the application opened is closed in both cases.
