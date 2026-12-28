---
id: UC-003
name: useOwnModel
title: Use your own model
actor: Developer
package: Persistence
status: draft
origin: code
sourceOfTruth: code
requirement: RF-003
layout: single
includes:
extends:
entryPoints: StandardEventSerializer, DefaultEventSerializer, getSerializer
interface:
---

# UC-003 Use your own model

Goal: store events in the document shape of the application.

| Field | Value |
| --- | --- |
| Actor | Developer |
| Level | User goal |
| Evidence | `src/mongoose-connector.ts:89`, `src/setup/event-model.ts:56`, `src/default/default-event.serializer.ts:9` |

## Preconditions

- The model has the lease fields and a unique index.

## Postconditions

- Success: the store reads and writes the model.
- Failure: database errors pass through.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Writes a model and an `EventSerializer` | The types check the serializer |
| 2 | Passes `model` and `serializer` in `rabbit.consumer` or `rabbit.publisher` | Builds the store on them |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | No `model` is given | Uses the default model named `modelName`, or the one already registered with that name | Ends |
| A2 | 2 | No `getIdentityFilter()` | Finds documents by `messageId` | Ends |

## Specification

![Specification of useOwnModel](./specification.svg)

```plantuml specification
@startuml
!theme plain
hide empty description
top to bottom direction
state "useOwnModel" as useOwnModel {
  state "Developer turn" as ActorTurn
  state model <<choice>>
  state "Store built" as Built
  [*] -down[bold]-> ActorTurn
  ActorTurn -down[bold]-> model : createConsumer()
  model -down[bold]-> Built : [own model]
  model -right-> [*] : [no model] A1
  Built -right-> [*] : no filter A2
  Built -down[bold]-> [*]
}
@enduml
```

## Analysis

| Class | Stereotype | Handles | Flows |
| --- | --- | --- | --- |
| `getEventModel` | control | Choice of the model | A1 |
| `EventSerializer` | entity | Document shape | A2 |

## Design

| Element | Kind | Code target | Flows |
| --- | --- | --- | --- |
| `createStore()` | Private method | `MongooseConnector` | A1 |
| `identity()` | Private method | `GenericMongooseStore` | A2 |

## Implementation

| Element | Location | Verified |
| --- | --- | --- |
| `createStore` | `src/mongoose-connector.ts:89` | read |
| `getEventModel` | `src/setup/event-model.ts:56` | read |
| `identity` | `src/store/generic-store.ts:260` | read |
| `StandardEventSerializer` | `src/default/default-event.serializer.ts:9` | read |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| TC-007 Custom and cached models | A1 | `test/event-model.test.ts:5` | passed |
| TC-008 Custom identity and status paths | A2 | `test/store.test.ts:36` | passed |
