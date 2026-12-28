---
id: DEC-002
status: draft
origin: code
sourceOfTruth: code
---

# DEC-002 El outbox se reserva documento a documento

## Contexto

Una pasada de pendientes no debe dar el mismo documento a dos réplicas.

## Decisión

Un lote es un bucle de `findOneAndUpdate`, ordenado por `nextAttemptAt` y `createdAt`. Todas las reservas de un lote caducan a la vez.

## Consecuencias

- Un lote de N documentos cuesta N viajes a la base de datos.
- La pasada no filtra por servicio: cada destino necesita su colección.
- La reserva de un evento conocido devuelve el evento pasado a `publish()`, así que se envía ese y no el documento guardado.
- Nada borra los documentos publicados.
