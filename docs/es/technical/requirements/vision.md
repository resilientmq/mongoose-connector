---
id: VIS
status: draft
origin: code
sourceOfTruth: code
---

# Visión

## Problema

El core declara un store, pero no tiene base de datos.

## Usuarios

Desarrolladores de servicios Node.js que usan ResilientMQ y MongoDB.

## Objetivos

- Un inbox y un outbox con leases atómicos y tokens de fencing.
- Un objeto que crea el consumidor y el publicador.
- El modelo de la aplicación, si lo tiene.

## Fuera del alcance

- Entrega exactamente una vez.
- Una transacción compartida con los datos de la aplicación.
- Limpieza de eventos antiguos.
