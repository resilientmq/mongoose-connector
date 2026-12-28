---
title: Errores
summary: Los errores que lanza el conector.
order: 40
---

| Mensaje | Cuándo |
|---|---|
| `[ResilientMQ:Mongoose] Consumer configuration is not available` | `createConsumer()` o `startConsumer()` sin `rabbit.consumer` |
| `[ResilientMQ:Mongoose] Publisher configuration is not available` | `createPublisher()` o `publish()` sin `rabbit.publisher` |
| `[ResilientMQ:Mongoose] Environment not initialized; call setEnvironment() first` | Una función de la fachada antes de `setEnvironment()` |
| `Inbox claim could not stabilize after concurrent deletion` | El evento se borró una y otra vez durante una reclamación |

Los errores de Mongoose y MongoDB se propagan. El de clave duplicada (`11000`) se gestiona: `saveEventIfNotExists` devuelve `false`. Un evento nuevo con payload `null` no pasa la validación cuando el publicador lo guarda.

Los errores del consumidor y del publicador están en la [referencia de errores del núcleo](https://github.com/resilientmq/core/blob/master/docs/es/reference/errors.md).
