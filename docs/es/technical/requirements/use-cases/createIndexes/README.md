---
id: UC-004
name: createIndexes
title: Crear los índices
actor: Developer
package: Persistencia
status: draft
origin: code
sourceOfTruth: code
requirement: RF-004
layout: single
includes:
extends:
entryPoints: getEventModel
interface:
---

# UC-004 Crear los índices

Objetivo: tener los índices únicos antes del primer mensaje.

| Campo | Valor |
| --- | --- |
| Actor | Desarrollador |
| Nivel | Objetivo de usuario |
| Evidencia | `src/setup/event-model.ts:56`, `src/setup/event-model.ts:90` |

## Precondiciones

- MongoDB está conectado.

## Postcondiciones

- Éxito: los índices del modelo existen.
- Fallo: `init()` se rechaza.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Llama a `getEventModel(name, undefined, client, role)` | Devuelve el modelo con ese nombre y lo registra si hace falta |
| 2 | Espera a `init()` | Mongoose crea los índices del esquema |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El nombre ya está registrado | Devuelve ese modelo con sus índices, sea cual sea el rol | Paso 2 |

Reglas: RN-001.

## Especificación

![Especificación de createIndexes](./specification.svg)

```plantuml specification
@startuml
!theme plain
hide empty description
top to bottom direction
state "createIndexes" as createIndexes {
  state "Turno del desarrollador" as ActorTurn
  state registered <<choice>>
  state "Modelo" as Model
  [*] -down[bold]-> ActorTurn
  ActorTurn -down[bold]-> registered : getEventModel()
  registered -down[bold]-> Model : [nombre nuevo]
  state "Modelo existente" as Existing
  registered -right-> Existing : [registrado] A1
  Existing -down-> Model
  Model -down[bold]-> [*] : init()
}
@enduml
```

## Análisis

| Clase | Estereotipo | Atiende | Flujos |
| --- | --- | --- | --- |
| `getEventModel` | control | Registro del modelo | A1 |

## Diseño

| Elemento | Tipo | Código | Flujos |
| --- | --- | --- | --- |
| `getEventModel()` | Función | `event-model.ts` | A1 |

## Implementación

| Elemento | Ubicación | Verificado |
| --- | --- | --- |
| `getEventModel` | `src/setup/event-model.ts:56` | leído |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| TC-009 Los modelos se guardan por nombre | A1 | `test/event-model.test.ts:5` | superada |
