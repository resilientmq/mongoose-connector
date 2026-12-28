---
id: DEC-001
status: draft
origin: code
sourceOfTruth: code
---

# DEC-001 One upsert claims an inbox event

## Context

The core asks the store for an atomic claim. Several replicas can receive the same event.

## Decision

One `findOneAndUpdate` with upsert inserts or takes the document and writes a new fencing token. The unique index turns a lost race into a duplicate key error, and the store then reads the document.

## Consequences

- Without the unique index two replicas can create two documents for one event.
- Transitions do not compare the lease time. An owner whose lease expired can still write until another claim replaces its token.
- A claim rewrites the stored payload and properties with those of the delivery.
