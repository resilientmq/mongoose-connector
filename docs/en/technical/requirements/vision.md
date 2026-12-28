---
id: VIS
status: draft
origin: code
sourceOfTruth: code
---

# Vision

## Problem

The core declares a store but has no database.

## Users

Developers of Node.js services that use ResilientMQ and MongoDB.

## Goals

- An inbox and an outbox with atomic leases and fencing tokens.
- One object that builds the consumer and the publisher.
- The model of the application, when it has one.

## Out of scope

- Exactly-once delivery.
- A shared transaction with the data of the application.
- Cleanup of old events.
