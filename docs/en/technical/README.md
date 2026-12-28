# Technical documentation

How `@resilientmq/mongoose-connector` is built, for whoever changes it. It covers what the connector owns: the MongoDB store, its leases and fencing tokens, and the connector object. The rest belongs to `@resilientmq/core`, see its [technical documentation](https://github.com/resilientmq/core/blob/master/docs/en/technical/README.md).

## Parts

![Parts of the connector and what they use](./parts.svg)

| Part | Owns |
| --- | --- |
| `MongooseConnector` | The consumer, the publisher, their stores and the order of shutdown |
| `GenericMongooseStore` | Claims, transitions and queries on one model |
| `getEventModel` | The default schema and its indexes |
| `StandardEventSerializer` | From an event to a document and back |
| `MongoConnection` | The shared Mongoose connection |
| `Environment` | One global connector for the functions |

## What comes from outside

| Input | How it is checked |
| --- | --- |
| Configuration | The connector only checks that the requested runtime exists. The core checks its options |
| Events | The default schema requires `messageId` and `payload` on insert through `create` |
| Custom model and serializer | Not checked. The store trusts their fields and indexes |
| Errors to store | Name, message and stack are cut to 256, 8192 and 32768 characters |

## Where to change each behavior

| Behavior | Source | Tests |
| --- | --- | --- |
| Claims and transitions | `src/store/generic-store.ts` | `test/store.test.ts`, `test/integration/mongodb.test.ts` |
| Schema and indexes | `src/setup/event-model.ts` | `test/event-model.test.ts` |
| Connector and functions | `src/mongoose-connector.ts`, `src/setup/environment.ts`, `src/core/` | `test/connector.test.ts` |
| Connection | `src/state/mongo-connection.ts` | `test/connection.test.ts` |
| Serialization | `src/default/default-event.serializer.ts` | `test/serializer.test.ts` |

## Sections

- [Domain model](./domain/README.md) and [glossary](./domain/glossary.md)
- [Requirements and use cases](./requirements/README.md)
- Decisions: [inbox claim](./quality/decisions/DEC-001-atomic-inbox-claim.md), [outbox claims](./quality/decisions/DEC-002-outbox-claims.md), [connection ownership](./quality/decisions/DEC-003-connection-ownership.md)
- [Open questions](./quality/open-questions.md)
