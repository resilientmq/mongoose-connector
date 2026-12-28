# Documentación técnica

Cómo está construido `@resilientmq/mongoose-connector`, para quien lo modifica. Recoge lo que es del conector: el store de MongoDB, sus leases y tokens de fencing, y el objeto conector. El resto es de `@resilientmq/core`, consulta su [documentación técnica](https://github.com/resilientmq/core/blob/master/docs/es/technical/README.md).

## Partes

![Partes del conector y lo que usan](./parts.svg)

| Parte | Se ocupa de |
| --- | --- |
| `MongooseConnector` | El consumidor, el publicador, sus stores y el orden de la parada |
| `GenericMongooseStore` | Reservas, cambios de estado y consultas sobre un modelo |
| `getEventModel` | El esquema por defecto y sus índices |
| `StandardEventSerializer` | De un evento a un documento y al revés |
| `MongoConnection` | La conexión de Mongoose compartida |
| `Environment` | Un conector global para las funciones |

## Lo que llega de fuera

| Entrada | Cómo se comprueba |
| --- | --- |
| Configuración | El conector solo comprueba que existe la parte pedida. El core comprueba sus opciones |
| Eventos | El esquema por defecto exige `messageId` y `payload` al insertar con `create` |
| Modelo y serializador propios | No se comprueban. El store confía en sus campos e índices |
| Errores que se guardan | Nombre, mensaje y traza se recortan a 256, 8192 y 32768 caracteres |

## Dónde cambiar cada comportamiento

| Comportamiento | Código | Pruebas |
| --- | --- | --- |
| Reservas y cambios de estado | `src/store/generic-store.ts` | `test/store.test.ts`, `test/integration/mongodb.test.ts` |
| Esquema e índices | `src/setup/event-model.ts` | `test/event-model.test.ts` |
| Conector y funciones | `src/mongoose-connector.ts`, `src/setup/environment.ts`, `src/core/` | `test/connector.test.ts` |
| Conexión | `src/state/mongo-connection.ts` | `test/connection.test.ts` |
| Serialización | `src/default/default-event.serializer.ts` | `test/serializer.test.ts` |

## Apartados

- [Modelo de dominio](./domain/README.md) y [glosario](./domain/glossary.md)
- [Requisitos y casos de uso](./requirements/README.md)
- Decisiones: [reserva del inbox](./quality/decisions/DEC-001-atomic-inbox-claim.md), [reservas del outbox](./quality/decisions/DEC-002-outbox-claims.md), [propiedad de la conexión](./quality/decisions/DEC-003-connection-ownership.md)
- [Preguntas abiertas](./quality/open-questions.md)
