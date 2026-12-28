---
title: Configuración
summary: Las opciones de MongooseConnector.
order: 20
---

| Opción | Obligatoria | Por defecto | Descripción |
|---|---|---|---|
| `mongo.uri` | sí | | URI de MongoDB |
| `mongo.options` | no | | `ConnectOptions` de Mongoose |
| `mongo.keepOtherConnections` | no | `false` | Hace que `disconnect()` cierre solo la conexión por defecto, no las que creó tu aplicación |
| `rabbit` | sí | | Contiene los dos componentes |
| `rabbit.consumer` | no | | Opciones del consumidor del núcleo sin `store`, más las tres de abajo |
| `rabbit.publisher` | no | | Opciones del publicador del núcleo sin `store`, más las tres de abajo |
| `rabbit.*.model` | no | | Tu modelo de Mongoose |
| `rabbit.*.modelName` | no | `consumer_event_log`, `publisher_event_log` | Nombre del modelo por defecto |
| `rabbit.*.serializer` | no | `DefaultEventSerializer` | Serializador del modelo |
| `logLevel` | no | `none`, el valor del núcleo | `none`, `error`, `warn`, `info` o `debug` |

Las opciones del núcleo están en su referencia del [consumidor](https://github.com/resilientmq/core/blob/master/docs/es/reference/consumer.md) y del [publicador](https://github.com/resilientmq/core/blob/master/docs/es/reference/publisher.md).

Un método que necesita un componente no configurado lanza `Consumer configuration is not available` o `Publisher configuration is not available`.
