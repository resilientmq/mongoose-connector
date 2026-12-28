---
id: DEC-001
status: draft
origin: code
sourceOfTruth: code
---

# DEC-001 Un upsert reserva un evento del inbox

## Contexto

El core pide al store una reserva atómica. Varias réplicas pueden recibir el mismo evento.

## Decisión

Un `findOneAndUpdate` con upsert inserta o toma el documento y escribe un token de fencing nuevo. El índice único convierte una carrera perdida en un error de clave duplicada, y entonces el store lee el documento.

## Consecuencias

- Sin el índice único dos réplicas pueden crear dos documentos para un evento.
- Los cambios de estado no comparan la hora del lease. Un propietario con el lease caducado todavía puede escribir hasta que otra reserva sustituye su token.
- Una reserva reescribe el contenido y las propiedades guardados con los de la entrega.
