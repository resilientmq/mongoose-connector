---
title: Cómo se guardan los eventos
summary: Identidades, leases, fencing y recuperación en MongoDB.
order: 10
---

## Identidad

| Almacén | Clave única | Propietario de una reclamación activa |
|---|---|---|
| Inbox | `serviceId`, `messageId` | `instanceId`, `fencingToken`, `leaseExpiresAt` |
| Outbox | `messageId` | `serviceId`, `instanceId`, `fencingToken`, `leaseExpiresAt` |

El núcleo entrega al almacén un hash del `serviceId` configurado y de la cola. Así, dos servicios pueden procesar el mismo mensaje de forma independiente.

El índice único hace seguras las reclamaciones. Una segunda inserción falla con el error de clave duplicada `11000`, que el almacén gestiona. Sin el índice, dos réplicas pueden crear dos documentos para un evento.

## Inbox

Una reclamación es un `findOneAndUpdate` con upsert. Inserta un evento nuevo como `PROCESSING`, o toma uno que esté `RECEIVED`, `RETRY` o `PROCESSING` con el lease vencido. Un evento `DONE` o `ERROR` devuelve `completed`. Un lease vivo devuelve `busy`. Una transición solo se aplica cuando coinciden `serviceId`, `instanceId` y `fencingToken`.

## Outbox

Gana el primer contenido guardado con un `messageId`. Si lo publicas otra vez mientras está pendiente, se envía el evento guardado, también en la publicación directa.

Una reclamación cambia el evento a `PUBLISHING`. Puede tomar eventos `PENDING_PUBLICATION` y `PUBLICATION_ERROR` cuyo `nextAttemptAt` haya pasado, y eventos `PUBLISHING` con el lease vencido. Una pasada reclama un documento cada vez, los más antiguos primero por `nextAttemptAt` y `createdAt`.

Una confirmación pasa el evento a `PUBLISHED`. Un fallo lo pasa a `PUBLICATION_ERROR` con la hora del siguiente intento.

> [!WARNING]
> La pasada de pendientes no filtra por servicio. Los publicadores que envían a destinos distintos deben usar colecciones distintas. Pon un `modelName` diferente a cada uno.

## Recuperación

Un lease vencido solo se toma cuando algo lo pide: una entrega nueva o una pasada de pendientes. Nada busca leases antiguos en segundo plano.

Los datos son de la aplicación: nada borra los eventos antiguos. Añade tu propia limpieza si la necesitas.
