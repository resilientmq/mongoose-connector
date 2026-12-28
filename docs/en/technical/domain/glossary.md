---
id: GLO
status: draft
origin: code
sourceOfTruth: code
---

# Glossary

Only the terms of the connector. Event, claim, lease, fencing token and the others are in the [glossary of the core](https://github.com/resilientmq/core/blob/master/docs/en/technical/domain/glossary.md).

| Term | Meaning | Avoid |
| --- | --- | --- |
| Connector | `MongooseConnector`: it builds the consumer and the publisher with their stores |  |
| Model | The Mongoose model that holds the documents of one store |  |
| Role | `consumer` or `publisher`: it decides the unique index of a default model |  |
| Serializer | An `EventSerializer`: document format, status field and identity filter |  |
| Identity filter | The query that finds the document of one event |  |
