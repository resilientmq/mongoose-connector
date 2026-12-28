---
id: UC-002
name: publishWithOutbox
title: Publish with a stored outbox
actor: Developer
package: Persistence
status: draft
origin: code
sourceOfTruth: code
requirement: RF-002
layout: single
includes:
extends:
entryPoints: publish, GenericMongooseStore
interface:
---

# UC-002 Publish with a stored outbox

Goal: keep each event in MongoDB until RabbitMQ confirms it.

| Field | Value |
| --- | --- |
| Actor | Developer |
| Level | User goal |
| Evidence | `src/mongoose-connector.ts:68`, `src/store/generic-store.ts:185`, `src/store/generic-store.ts:200` |

## Preconditions

- The unique index of the outbox exists.
- Publishers with different destinations use different collections.

## Postconditions

- Success: the document is `PUBLISHED`.
- Failure: the document is `PUBLICATION_ERROR` with its next attempt time.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Configures `rabbit.publisher` and calls `publish(event)` | Connects, inserts the document, claims it and publishes |
| 2 | Runs a pending pass | Claims due documents one by one, oldest first, and publishes them |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | `rabbit.publisher` is missing | Throws an error | Ends |
| A2 | 1 | The identity exists | Does not insert; claims it unless it is published or not due | Step 2 |
| A3 | 2 | The publication fails | Releases it with `nextAttemptAt` and the error | Step 2 |
| A4 | 2 | The token no longer matches | The transition returns `false` | Step 2 |

Rules: RN-001, RN-002, RN-004, RN-005, RN-006.

## Specification

![Specification of publishWithOutbox](./specification.svg)

```plantuml specification
@startuml
!theme plain
hide empty description
top to bottom direction
state "publishWithOutbox" as publishWithOutbox {
  state "Developer turn" as ActorTurn
  state configured <<choice>>
  state "Stored" as Stored
  state outcome <<choice>>
  [*] -down[bold]-> ActorTurn
  ActorTurn -down[bold]-> configured : publish()
  configured -down[bold]-> Stored : [configured] A2
  configured -right[dashed]-> [*] : error: [missing] A1
  Stored -down[bold]-> outcome : claim
  outcome -down[bold]-> [*] : PUBLISHED
  outcome -up[dashed]-> Stored : error: publication A3\nerror: token lost A4
}
@enduml
```

## Analysis

| Class | Stereotype | Handles | Flows |
| --- | --- | --- | --- |
| `MongooseConnector` | control | One publisher per connector | A1 |
| `GenericMongooseStore` | boundary | MongoDB | A2, A3, A4 |

## Design

![Sequence of publishWithOutbox](./sequence.svg)

```plantuml sequence
@startuml
!theme plain
skinparam maxMessageSize 170
skinparam wrapWidth 190
participant "MongooseConnector" as M
participant "ResilientEventPublisher" as P
participant "GenericMongooseStore" as S
[-> M : publish() (A1)
M -> P : publish()
P -> S : saveEventIfNotExists()
S -> S : create
S --> P : true / false (A2)
P -> S : claimPublishEvent()
S -> S : findOneAndUpdate
P -> P : publish and confirm
alt confirmed
  P -> S : completePublishedEvent()
  S --> P : true / false (A4)
else failure (A3)
  P -> S : releasePublishEvent()
end
@enduml
```

| Element | Kind | Code target | Flows |
| --- | --- | --- | --- |
| `publish()` | Method | `MongooseConnector` | A1 |
| `saveEventIfNotExists()` | Method | `GenericMongooseStore` | A2 |
| `releasePublishEvent()` | Method | `GenericMongooseStore` | A3, A4 |

## Implementation

| Element | Location | Verified |
| --- | --- | --- |
| `publish` | `src/mongoose-connector.ts:68` | read |
| `saveEventIfNotExists` | `src/store/generic-store.ts:38` | read |
| `claimPublishEvent` | `src/store/generic-store.ts:185` | read |
| `claimPendingEvents` | `src/store/generic-store.ts:200` | read |
| `completePublishedEvent` | `src/store/generic-store.ts:222` | read |
| `releasePublishEvent` | `src/store/generic-store.ts:242` | read |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| TC-004 A missing runtime fails | A1 | `test/connector.test.ts:89` | passed |
| TC-005 Duplicate inserts | A2 | `test/store.test.ts:51` | passed |
| TC-006 Fenced outbox transitions | A3, A4 | `test/store.test.ts:155` | passed |
