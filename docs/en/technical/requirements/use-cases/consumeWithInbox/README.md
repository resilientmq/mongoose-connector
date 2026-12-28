---
id: UC-001
name: consumeWithInbox
title: Consume with a stored inbox
actor: Developer
package: Persistence
status: draft
origin: code
sourceOfTruth: code
requirement: RF-001
layout: single
includes:
extends:
entryPoints: MongooseConnector, Environment, setEnvironment, consume, disconnect, MongoConnection
interface:
---

# UC-001 Consume with a stored inbox

Goal: consume events once completed duplicates are remembered in MongoDB.

| Field | Value |
| --- | --- |
| Actor | Developer |
| Level | User goal |
| Evidence | `src/mongoose-connector.ts:48`, `src/store/generic-store.ts:102`, `src/store/generic-store.ts:160` |

## Preconditions

- MongoDB and RabbitMQ are reachable.
- The unique index of the inbox exists.

## Postconditions

- Success: the handler ran and the document is `DONE`.
- Failure: the document is `RETRY` or `ERROR`, or stays `PROCESSING` until its lease expires.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Configures `rabbit.consumer` and calls `startConsumer()`, or `setEnvironment()` and `consume()` | Connects Mongoose, builds the store and starts the consumer of the core |
| 2 | Handles an event | Claims the document, runs the handler and writes the result |
| 3 | Calls `disconnect()` | Stops the consumer and the publisher, then closes Mongoose |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | `rabbit.consumer` is missing, or the facade is not configured | Throws an error | Ends |
| A2 | 2 | The document is `DONE` or `ERROR` | Returns `completed` | Step 2 |
| A3 | 2 | Another owner has a live lease | Returns `busy` | Step 2 |
| A4 | 2 | The token no longer matches | The transition returns `false` | Step 2 |

Rules: RN-001, RN-002, RN-003, RN-005.

## Specification

![Specification of consumeWithInbox](./specification.svg)

```plantuml specification
@startuml
!theme plain
hide empty description
top to bottom direction
state "consumeWithInbox" as consumeWithInbox {
  state "Developer turn" as ActorTurn
  state configured <<choice>>
  state "Consuming" as Consuming
  state claim <<choice>>
  [*] -down[bold]-> ActorTurn
  ActorTurn -down[bold]-> configured : startConsumer()
  configured -down[bold]-> Consuming : [configured]
  configured -right[dashed]-> [*] : error: [missing] A1
  Consuming -down[bold]-> claim : delivery
  claim -up[bold]-> Consuming : acquired
  claim -up[dashed]-> Consuming : completed A2\nbusy A3\nerror: token lost A4
  Consuming -down[bold]-> [*] : disconnect()
}
@enduml
```

## Analysis

| Class | Stereotype | Handles | Flows |
| --- | --- | --- | --- |
| `MongooseConnector` | control | Wiring and shutdown | A1 |
| `GenericMongooseStore` | boundary | MongoDB | A2, A3, A4 |

## Design

![Sequence of consumeWithInbox](./sequence.svg)

```plantuml sequence
@startuml
!theme plain
skinparam maxMessageSize 170
skinparam wrapWidth 190
participant "MongooseConnector" as M
participant "ResilientConsumer" as C
participant "GenericMongooseStore" as S
[-> M : startConsumer() (A1)
M -> C : start()
C -> S : claimConsumeEvent()
S -> S : upsert
alt a document is returned
  S --> C : acquired
  C -> C : handler
  C -> S : transitionConsumeEvent()
  S -> S : updateOne with token
  S --> C : true / false (A4)
else no match or duplicate key
  S -> S : findOne
  S --> C : completed (A2) / busy (A3)
end
@enduml
```

| Element | Kind | Code target | Flows |
| --- | --- | --- | --- |
| `startConsumer()` | Method | `MongooseConnector` | A1 |
| `claimConsumeEvent()` | Method | `GenericMongooseStore` | A2, A3 |
| `transitionConsumeEvent()` | Method | `GenericMongooseStore` | A4 |

## Implementation

| Element | Location | Verified |
| --- | --- | --- |
| `createConsumer` | `src/mongoose-connector.ts:36` | read |
| `claimConsumeEvent` | `src/store/generic-store.ts:102` | read |
| `transitionConsumeEvent` | `src/store/generic-store.ts:160` | read |
| `disconnect` | `src/mongoose-connector.ts:74` | read |
| `setConfig` | `src/setup/environment.ts:10` | read |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| TC-001 A missing runtime fails | A1 | `test/connector.test.ts:89` | passed |
| TC-002 Fenced inbox leases | A2, A3, A4 | `test/store.test.ts:65` | passed |
| TC-003 Contention on a claim | A3 | `test/store.test.ts:109` | passed |
