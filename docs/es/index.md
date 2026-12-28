---
title: Conector Mongoose de ResilientMQ
summary: Qué hace el conector y por dónde empezar.
order: 1
---

`@resilientmq/mongoose-connector` guarda el inbox y el outbox de [`@resilientmq/core`](https://github.com/resilientmq/core) en MongoDB, mediante Mongoose. Forma parte de ResilientMQ y tiene licencia MIT.

Ofrece:

- `MongooseConnector`, que crea el consumidor y el publicador con sus almacenes y comparte una conexión a MongoDB.
- `GenericMongooseStore`, el almacén que implementa las reclamaciones atómicas, los leases y los tokens de fencing de core 3.
- Modelos por defecto con sus índices, o tu propio modelo y serializador.

La entrega es al menos una vez. RabbitMQ y MongoDB no comparten transacción, así que haz tus manejadores idempotentes.

## Por dónde seguir

- [Instalación](page:getting-started/installation) y [Primer uso](page:getting-started/first-use).
- [Cómo se guardan los eventos](page:concepts/persistence).
- [Elegir un conector](page:guides/choose-a-connector).
- [API](page:reference/api) y [Modelo de datos](page:reference/data-model).
