---
id: UC-004
name: createIndexes
title: Create the indexes
actor: Developer
package: Persistence
status: draft
origin: code
sourceOfTruth: code
requirement: RF-004
layout: single
includes:
extends:
entryPoints: getEventModel
interface:
---

# UC-004 Create the indexes

Goal: have the unique indexes before the first message.

| Field | Value |
| --- | --- |
| Actor | Developer |
| Level | User goal |
| Evidence | `src/setup/event-model.ts:56`, `src/setup/event-model.ts:90` |

## Preconditions

- MongoDB is connected.

## Postconditions

- Success: the indexes of the model exist.
- Failure: `init()` rejects.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Calls `getEventModel(name, undefined, client, role)` | Returns the model of that name, registering it if needed |
| 2 | Waits for `init()` | Mongoose builds the indexes of the schema |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The name is already registered | Returns that model with its own indexes, whatever the role | Step 2 |

Rules: RN-001.

## Specification

![Specification of createIndexes](./specification.svg)

```plantuml specification
@startuml
!theme plain
hide empty description
top to bottom direction
state "createIndexes" as createIndexes {
  state "Developer turn" as ActorTurn
  state registered <<choice>>
  state "Model" as Model
  [*] -down[bold]-> ActorTurn
  ActorTurn -down[bold]-> registered : getEventModel()
  registered -down[bold]-> Model : [new name]
  state "Existing model" as Existing
  registered -right-> Existing : [registered] A1
  Existing -down-> Model
  Model -down[bold]-> [*] : init()
}
@enduml
```

## Analysis

| Class | Stereotype | Handles | Flows |
| --- | --- | --- | --- |
| `getEventModel` | control | Registration of the model | A1 |

## Design

| Element | Kind | Code target | Flows |
| --- | --- | --- | --- |
| `getEventModel()` | Function | `event-model.ts` | A1 |

## Implementation

| Element | Location | Verified |
| --- | --- | --- |
| `getEventModel` | `src/setup/event-model.ts:56` | read |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| TC-009 Models are cached by name | A1 | `test/event-model.test.ts:5` | passed |
