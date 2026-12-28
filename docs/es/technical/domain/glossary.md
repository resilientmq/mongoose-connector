---
id: GLO
status: draft
origin: code
sourceOfTruth: code
---

# Glosario

Solo los términos del conector. Evento, reserva, lease, token de fencing y los demás están en el [glosario del core](https://github.com/resilientmq/core/blob/master/docs/es/technical/domain/glossary.md).

| Término | Significado | Evitar |
| --- | --- | --- |
| Conector | `MongooseConnector`: crea el consumidor y el publicador con sus stores |  |
| Modelo | El modelo de Mongoose que guarda los documentos de un store |  |
| Rol | `consumer` o `publisher`: decide el índice único de un modelo por defecto |  |
| Serializador | Un `EventSerializer`: formato del documento, campo de estado y filtro de identidad |  |
| Filtro de identidad | La consulta que encuentra el documento de un evento |  |
