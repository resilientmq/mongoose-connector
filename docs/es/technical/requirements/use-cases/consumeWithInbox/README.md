---
id: UC-001
name: consumeWithInbox
title: Consumir con un inbox guardado
actor: Developer
package: Persistencia
status: draft
origin: code
sourceOfTruth: code
requirement: RF-001
layout: single
includes:
extends:
entryPoints: MongooseConnector, Environment, setEnvironment, consume, disconnect, MongoConnection
interface:
---

# UC-001 Consumir con un inbox guardado

Objetivo: consumir eventos recordando en MongoDB los duplicados ya completados.

| Campo | Valor |
| --- | --- |
| Actor | Desarrollador |
| Nivel | Objetivo de usuario |
| Evidencia | `src/mongoose-connector.ts:48`, `src/store/generic-store.ts:102`, `src/store/generic-store.ts:160` |

## Precondiciones

- MongoDB y RabbitMQ son accesibles.
- Existe el índice único del inbox.

## Postcondiciones

- Éxito: el handler se ha ejecutado y el documento está en `DONE`.
- Fallo: el documento queda en `RETRY` o `ERROR`, o sigue en `PROCESSING` hasta que caduca su lease.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Configura `rabbit.consumer` y llama a `startConsumer()`, o a `setEnvironment()` y `consume()` | Conecta Mongoose, crea el store y arranca el consumidor del core |
| 2 | Atiende un evento | Reserva el documento, ejecuta el handler y escribe el resultado |
| 3 | Llama a `disconnect()` | Detiene el consumidor y el publicador y después cierra Mongoose |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | Falta `rabbit.consumer`, o las funciones no están configuradas | Lanza un error | Termina |
| A2 | 2 | El documento está en `DONE` o `ERROR` | Devuelve `completed` | Paso 2 |
| A3 | 2 | Otro propietario tiene un lease vigente | Devuelve `busy` | Paso 2 |
| A4 | 2 | El token ya no coincide | El cambio de estado devuelve `false` | Paso 2 |

Reglas: RN-001, RN-002, RN-003, RN-005.

## Especificación

![Especificación de consumeWithInbox](./specification.svg)

```plantuml specification
@startuml
!theme plain
hide empty description
top to bottom direction
state "consumeWithInbox" as consumeWithInbox {
  state "Turno del desarrollador" as ActorTurn
  state configured <<choice>>
  state "Consumiendo" as Consuming
  state claim <<choice>>
  [*] -down[bold]-> ActorTurn
  ActorTurn -down[bold]-> configured : startConsumer()
  configured -down[bold]-> Consuming : [configurado]
  configured -right[dashed]-> [*] : error: [falta] A1
  Consuming -down[bold]-> claim : entrega
  claim -up[bold]-> Consuming : acquired
  claim -up[dashed]-> Consuming : completed A2\nbusy A3\nerror: token perdido A4
  Consuming -down[bold]-> [*] : disconnect()
}
@enduml
```

## Análisis

| Clase | Estereotipo | Atiende | Flujos |
| --- | --- | --- | --- |
| `MongooseConnector` | control | Montaje y parada | A1 |
| `GenericMongooseStore` | boundary | MongoDB | A2, A3, A4 |

## Diseño

![Secuencia de consumeWithInbox](./sequence.svg)

```plantuml sequence
@startuml
!theme plain
skinparam maxMessageSize 170
skinparam wrapWidth 190
participant "MongooseConnector" as M
participant "ResilientConsumer" as C
participant "GenericMongooseStore" as S
[-> M : startConsumer() (A1)
M -> C : start()
C -> S : claimConsumeEvent()
S -> S : upsert
alt devuelve un documento
  S --> C : acquired
  C -> C : handler
  C -> S : transitionConsumeEvent()
  S -> S : updateOne con token
  S --> C : true o false (A4)
else sin coincidencia o clave duplicada
  S -> S : findOne
  S --> C : completed (A2) o busy (A3)
end
@enduml
```

| Elemento | Tipo | Código | Flujos |
| --- | --- | --- | --- |
| `startConsumer()` | Método | `MongooseConnector` | A1 |
| `claimConsumeEvent()` | Método | `GenericMongooseStore` | A2, A3 |
| `transitionConsumeEvent()` | Método | `GenericMongooseStore` | A4 |

## Implementación

| Elemento | Ubicación | Verificado |
| --- | --- | --- |
| `createConsumer` | `src/mongoose-connector.ts:36` | leído |
| `claimConsumeEvent` | `src/store/generic-store.ts:102` | leído |
| `transitionConsumeEvent` | `src/store/generic-store.ts:160` | leído |
| `disconnect` | `src/mongoose-connector.ts:74` | leído |
| `setConfig` | `src/setup/environment.ts:10` | leído |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| TC-001 Una parte sin configurar falla | A1 | `test/connector.test.ts:89` | superada |
| TC-002 Leases del inbox con fencing | A2, A3, A4 | `test/store.test.ts:65` | superada |
| TC-003 Competencia por una reserva | A3 | `test/store.test.ts:109` | superada |
