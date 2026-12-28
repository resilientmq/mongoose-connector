---
id: UC-002
name: publishWithOutbox
title: Publicar con un outbox guardado
actor: Developer
package: Persistencia
status: draft
origin: code
sourceOfTruth: code
requirement: RF-002
layout: single
includes:
extends:
entryPoints: publish, GenericMongooseStore
interface:
---

# UC-002 Publicar con un outbox guardado

Objetivo: guardar cada evento en MongoDB hasta que RabbitMQ lo confirme.

| Campo | Valor |
| --- | --- |
| Actor | Desarrollador |
| Nivel | Objetivo de usuario |
| Evidencia | `src/mongoose-connector.ts:68`, `src/store/generic-store.ts:185`, `src/store/generic-store.ts:200` |

## Precondiciones

- Existe el índice único del outbox.
- Los publicadores con destinos distintos usan colecciones distintas.

## Postcondiciones

- Éxito: el documento está en `PUBLISHED`.
- Fallo: el documento está en `PUBLICATION_ERROR` con la hora del siguiente intento.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Configura `rabbit.publisher` y llama a `publish(event)` | Conecta, inserta el documento, lo reserva y publica |
| 2 | Ejecuta una pasada de pendientes | Reserva uno a uno los documentos que tocan, del más antiguo en adelante, y los publica |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | Falta `rabbit.publisher` | Lanza un error | Termina |
| A2 | 1 | La identidad ya existe | No inserta; lo reserva salvo que esté publicado o no toque aún | Paso 2 |
| A3 | 2 | La publicación falla | Lo libera con `nextAttemptAt` y el error | Paso 2 |
| A4 | 2 | El token ya no coincide | El cambio de estado devuelve `false` | Paso 2 |

Reglas: RN-001, RN-002, RN-004, RN-005, RN-006.

## Especificación

![Especificación de publishWithOutbox](./specification.svg)

```plantuml specification
@startuml
!theme plain
hide empty description
top to bottom direction
state "publishWithOutbox" as publishWithOutbox {
  state "Turno del desarrollador" as ActorTurn
  state configured <<choice>>
  state "Guardado" as Stored
  state outcome <<choice>>
  [*] -down[bold]-> ActorTurn
  ActorTurn -down[bold]-> configured : publish()
  configured -down[bold]-> Stored : [configurado] A2
  configured -right[dashed]-> [*] : error: [falta] A1
  Stored -down[bold]-> outcome : reserva
  outcome -down[bold]-> [*] : PUBLISHED
  outcome -up[dashed]-> Stored : error: publicación A3\nerror: token perdido A4
}
@enduml
```

## Análisis

| Clase | Estereotipo | Atiende | Flujos |
| --- | --- | --- | --- |
| `MongooseConnector` | control | Un publicador por conector | A1 |
| `GenericMongooseStore` | boundary | MongoDB | A2, A3, A4 |

## Diseño

![Secuencia de publishWithOutbox](./sequence.svg)

```plantuml sequence
@startuml
!theme plain
skinparam maxMessageSize 170
skinparam wrapWidth 190
participant "MongooseConnector" as M
participant "ResilientEventPublisher" as P
participant "GenericMongooseStore" as S
[-> M : publish() (A1)
M -> P : publish()
P -> S : saveEventIfNotExists()
S -> S : create
S --> P : true o false (A2)
P -> S : claimPublishEvent()
S -> S : findOneAndUpdate
P -> P : publicar y confirmar
alt confirmado
  P -> S : completePublishedEvent()
  S --> P : true o false (A4)
else fallo (A3)
  P -> S : releasePublishEvent()
end
@enduml
```

| Elemento | Tipo | Código | Flujos |
| --- | --- | --- | --- |
| `publish()` | Método | `MongooseConnector` | A1 |
| `saveEventIfNotExists()` | Método | `GenericMongooseStore` | A2 |
| `releasePublishEvent()` | Método | `GenericMongooseStore` | A3, A4 |

## Implementación

| Elemento | Ubicación | Verificado |
| --- | --- | --- |
| `publish` | `src/mongoose-connector.ts:68` | leído |
| `saveEventIfNotExists` | `src/store/generic-store.ts:38` | leído |
| `claimPublishEvent` | `src/store/generic-store.ts:185` | leído |
| `claimPendingEvents` | `src/store/generic-store.ts:200` | leído |
| `completePublishedEvent` | `src/store/generic-store.ts:222` | leído |
| `releasePublishEvent` | `src/store/generic-store.ts:242` | leído |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| TC-004 Una parte sin configurar falla | A1 | `test/connector.test.ts:89` | superada |
| TC-005 Inserciones duplicadas | A2 | `test/store.test.ts:51` | superada |
| TC-006 Cambios del outbox con fencing | A3, A4 | `test/store.test.ts:155` | superada |
