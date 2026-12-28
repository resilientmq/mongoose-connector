---
title: API
summary: Todo lo que exporta el paquete.
order: 10
---

## `MongooseConnector`

`new MongooseConnector(config, mongoConnection?)`. No abre nada. `mongoConnection` es por defecto `MongoConnection.getInstance()`. Con `logLevel`, llama a `setLogLevel` del núcleo.

| Método | Qué hace |
|---|---|
| `connect()` | Conecta Mongoose, salvo que ya esté conectado |
| `createConsumer()` | Crea el `ResilientConsumer` una vez. No conecta |
| `startConsumer()` | `connect()`, crea el consumidor y lo arranca |
| `createPublisher()` | Crea el `ResilientEventPublisher` una vez. No conecta |
| `publish(event, {storeOnly?})` | `connect()` y publica con ese publicador |
| `disconnect()` | Detiene el consumidor y el publicador y desconecta Mongoose |

Si Mongoose ya está conectado, `connect()` usa esa conexión e ignora `mongo.uri`.

## Funciones

| Exportación | Qué hace |
|---|---|
| `setEnvironment(config)` | Fija la configuración global y conecta MongoDB |
| `consume()` | Arranca el consumidor. Lo devuelve |
| `publish(event, options?)` | Publica con el conector global |
| `disconnect()` | Detiene y borra el conector global |
| `getEventModel(name, customModel?, client?, role?)` | Devuelve `customModel`, o el modelo registrado como `name`, o uno nuevo por defecto. `client` es por defecto `mongoose` y `role` `'publisher'` |
| `getSerializer()` | Devuelve `DefaultEventSerializer` |

## Clases y valores

| Exportación | Qué es |
|---|---|
| `Environment` | Registro estático tras las funciones: `setConfig`, `get`, `getConnector`, `reset` |
| `GenericMongooseStore` | `new GenericMongooseStore(model, serializer?)`, el almacén |
| `StandardEventSerializer` | La clase del serializador por defecto |
| `DefaultEventSerializer` | Una instancia compartida de ella |
| `MongoConnection` | Gestor de conexión: `getInstance()`, `connect(uri, options?)`, `disconnect({keepOtherConnections?})`, `status`, `client`. `new MongoConnection(mongoose)` admite otra instancia |

## `GenericMongooseStore`

Implementa `ConsumerEventStore` y `DistributedPublisherEventStore`. Además de esos métodos tiene `getPendingEvents(status, limit = 100)`, `getEventsByStatus(status)` y `batchUpdateEventStatus(updates)`. Consulta la [referencia del almacén de eventos](https://github.com/resilientmq/core/blob/master/docs/es/reference/event-store.md) del núcleo.

## Tipos

`MongooseConnectorConfig`, `MongooseConsumerConfig`, `MongoosePublisherConfig`, `MongooseStoreOptions`, `EventSerializer`, `StoredEventDocument`, `MongooseEventDocument`, `MongooseStoreRole`.

`EventSerializer` tiene `toStorageFormat(event)`, `fromStorageFormat(document)`, `getStatusField()` y el opcional `getIdentityFilter(event)`.
