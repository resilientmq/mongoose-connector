---
id: REQ
status: draft
origin: code
sourceOfTruth: code
---

# Requisitos

- [Visión](./vision.md)
- [Actores](./actors.md)
- [Catálogo de requisitos](./requirements.md)

## Casos de uso

<!-- use-cases:start -->

4 casos de uso, 1 actor.

| ID | Caso de uso | Actor | Paquete | Requisito | Análisis | Diseño | Implementación | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UC-001 | [Consumir con un inbox guardado](./use-cases/consumeWithInbox/README.md) | Desarrollador | Persistencia | RF-001 | [análisis](./use-cases/consumeWithInbox/README.md#análisis) | [diseño](./use-cases/consumeWithInbox/README.md#diseño) | [implementación](./use-cases/consumeWithInbox/README.md#implementación) | borrador |
| UC-002 | [Publicar con un outbox guardado](./use-cases/publishWithOutbox/README.md) | Desarrollador | Persistencia | RF-002 | [análisis](./use-cases/publishWithOutbox/README.md#análisis) | [diseño](./use-cases/publishWithOutbox/README.md#diseño) | [implementación](./use-cases/publishWithOutbox/README.md#implementación) | borrador |
| UC-003 | [Usar un modelo propio](./use-cases/useOwnModel/README.md) | Desarrollador | Persistencia | RF-003 | [análisis](./use-cases/useOwnModel/README.md#análisis) | [diseño](./use-cases/useOwnModel/README.md#diseño) | [implementación](./use-cases/useOwnModel/README.md#implementación) | borrador |
| UC-004 | [Crear los índices](./use-cases/createIndexes/README.md) | Desarrollador | Persistencia | RF-004 | [análisis](./use-cases/createIndexes/README.md#análisis) | [diseño](./use-cases/createIndexes/README.md#diseño) | [implementación](./use-cases/createIndexes/README.md#implementación) | borrador |

### Diagrama de casos de uso

![Casos de uso](./use-case-overview.svg)

<!-- use-cases:end -->
