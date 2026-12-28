---
id: UC-003
name: useOwnModel
title: Usar un modelo propio
actor: Developer
package: Persistencia
status: draft
origin: code
sourceOfTruth: code
requirement: RF-003
layout: single
includes:
extends:
entryPoints: StandardEventSerializer, DefaultEventSerializer, getSerializer
interface:
---

# UC-003 Usar un modelo propio

Objetivo: guardar los eventos con la forma de documento de la aplicación.

| Campo | Valor |
| --- | --- |
| Actor | Desarrollador |
| Nivel | Objetivo de usuario |
| Evidencia | `src/mongoose-connector.ts:89`, `src/setup/event-model.ts:56`, `src/default/default-event.serializer.ts:9` |

## Precondiciones

- El modelo tiene los campos del lease y un índice único.

## Postcondiciones

- Éxito: el store lee y escribe en el modelo.
- Fallo: los errores de la base de datos llegan tal cual.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Escribe un modelo y un `EventSerializer` | Los tipos comprueban el serializador |
| 2 | Pasa `model` y `serializer` en `rabbit.consumer` o `rabbit.publisher` | Crea el store sobre ellos |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | No se pasa `model` | Usa el modelo por defecto llamado `modelName`, o el ya registrado con ese nombre | Termina |
| A2 | 2 | Sin `getIdentityFilter()` | Busca los documentos por `messageId` | Termina |

## Especificación

![Especificación de useOwnModel](./specification.svg)

```plantuml specification
@startuml
!theme plain
hide empty description
top to bottom direction
state "useOwnModel" as useOwnModel {
  state "Turno del desarrollador" as ActorTurn
  state model <<choice>>
  state "Store creado" as Built
  [*] -down[bold]-> ActorTurn
  ActorTurn -down[bold]-> model : createConsumer()
  model -down[bold]-> Built : [modelo propio]
  model -right-> [*] : [sin modelo] A1
  Built -right-> [*] : sin filtro A2
  Built -down[bold]-> [*]
}
@enduml
```

## Análisis

| Clase | Estereotipo | Atiende | Flujos |
| --- | --- | --- | --- |
| `getEventModel` | control | Elección del modelo | A1 |
| `EventSerializer` | entity | Forma del documento | A2 |

## Diseño

| Elemento | Tipo | Código | Flujos |
| --- | --- | --- | --- |
| `createStore()` | Método privado | `MongooseConnector` | A1 |
| `identity()` | Método privado | `GenericMongooseStore` | A2 |

## Implementación

| Elemento | Ubicación | Verificado |
| --- | --- | --- |
| `createStore` | `src/mongoose-connector.ts:89` | leído |
| `getEventModel` | `src/setup/event-model.ts:56` | leído |
| `identity` | `src/store/generic-store.ts:260` | leído |
| `StandardEventSerializer` | `src/default/default-event.serializer.ts:9` | leído |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| TC-007 Modelos propios y en caché | A1 | `test/event-model.test.ts:5` | superada |
| TC-008 Rutas propias de identidad y estado | A2 | `test/store.test.ts:36` | superada |
