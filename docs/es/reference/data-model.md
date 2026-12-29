---
title: Modelo de datos
summary: Campos, índices y estados de los modelos por defecto.
order: 30
---

Las colecciones por defecto son `consumer_event_logs` y `publisher_event_logs`, el plural que hace Mongoose de los nombres de modelo.

## Campos

| Campo | Tipo | Notas |
|---|---|---|
| `messageId` | String | Obligatorio |
| `type` | String | |
| `payload` | Mixed | Obligatorio |
| `status` | String | Indexado |
| `routingKey` | String | |
| `properties` | Mixed | Propiedades AMQP |
| `serviceId` | String | |
| `instanceId` | String | |
| `fencingToken` | String | |
| `leaseExpiresAt` | Date | |
| `attempt` | Number | 0 por defecto. Inbox: intento de entrega. Outbox: número de reclamaciones |
| `lastAttemptAt` | Date | |
| `completedAt` | Date | Inbox |
| `nextAttemptAt` | Date | Outbox |
| `publishedAt` | Date | Outbox |
| `errorName` | String | Hasta 256 caracteres |
| `errorMessage` | String | Hasta 8192 caracteres |
| `errorStack` | String | Hasta 32768 caracteres |
| `createdAt`, `updatedAt` | Date | Los pone Mongoose |

Los modelos usan `versionKey: false` y `minimize: false`.

## Contenidos

El serializador por defecto guarda el contenido (`payload`) de forma que publicarlo desde el outbox envía el mismo JSON que publicar el evento directamente.

| En el contenido | Se guarda y se lee como |
|---|---|
| `Buffer`, `Date` | El mismo tipo |
| Un objeto con un método `toJSON()`, como un documento de Mongoose o una `URL` | El resultado de `toJSON()` |
| Un array tipado distinto de `Buffer`, como `Uint8Array` | Un objeto indexado por posición |
| Una propiedad con `undefined` | No se guarda. En un array es `null` |

Un `Map` es la excepción: sus entradas se guardan, mientras que una publicación directa envía `{}`. Conviértelo en un objeto o un array antes de publicar.

Un serializador propio recibe el contenido tal como se publica y lo devuelve como decida. Sin una conversión, un `Buffer` guardado vuelve de MongoDB como un `Binary` de BSON, que se publica como una cadena en base64.

## Índices

| Índice | Rol |
|---|---|
| `{serviceId: 1, messageId: 1}` único | Inbox |
| `{messageId: 1}` único | Outbox |
| `{status: 1}` | Ambos |
| `{status: 1, nextAttemptAt: 1, leaseExpiresAt: 1, createdAt: 1}` | Ambos |
| `{serviceId: 1, status: 1, leaseExpiresAt: 1}` | Ambos |

## Estados

Inbox: `PROCESSING`, `DONE`, `RETRY`, `ERROR`, y `RECEIVED` para eventos guardados sin reclamación. Outbox: `PENDING_PUBLICATION`, `PUBLISHING`, `PUBLISHED`, `PUBLICATION_ERROR`.
