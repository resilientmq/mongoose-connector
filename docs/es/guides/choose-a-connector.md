---
title: Elegir un conector
summary: Diferencias entre el conector Mongoose y el conector Prisma.
order: 10
---

Los dos implementan los mismos contratos de almacén de `@resilientmq/core` 3. Elige según la base de datos que ya usas.

| | Conector Mongoose | Conector Prisma |
|---|---|---|
| Bases de datos | MongoDB | PostgreSQL, MySQL, MariaDB, SQLite |
| Punto de entrada | `MongooseConnector` crea el consumidor y el publicador | Una factoría crea almacenes que pasas a las clases del núcleo |
| Conexión a la base de datos | La abre y la cierra el conector | Es de tu aplicación |
| Esquema | Modelos creados en ejecución, índices de Mongoose | Modelos añadidos a `schema.prisma` y migrados |
| Separación de aplicaciones | `modelName` (colecciones) | `namespace` (una columna) |
| Tu propia forma de guardar | `model` y `serializer` propios | Nombres de tabla y de delegado |
| Métricas guardadas | No | Tabla opcional |
| Tipos del payload | BSON conserva los `Date` | JSON: un `Date` vuelve como cadena |
| Versión | 3.x | 0.1.x |

Para usar otra base de datos, [escribe un almacén de eventos](https://github.com/resilientmq/core/blob/master/docs/es/guides/write-an-event-store.md).
