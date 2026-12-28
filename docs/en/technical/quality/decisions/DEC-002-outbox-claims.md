---
id: DEC-002
status: draft
origin: code
sourceOfTruth: code
---

# DEC-002 The outbox is claimed document by document

## Context

A pending pass must not give the same document to two replicas.

## Decision

A batch is a loop of `findOneAndUpdate`, ordered by `nextAttemptAt` and `createdAt`. All claims of a batch expire at the same time.

## Consequences

- A batch of N documents takes N round trips.
- The pass does not filter by service: each destination needs its own collection.
- The claim of a known event returns the event passed to `publish()`, so that one is sent, not the stored document.
- Nothing deletes published documents.
