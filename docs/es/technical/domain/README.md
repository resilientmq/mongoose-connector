---
id: DOM
status: draft
origin: code
sourceOfTruth: code
---

# Modelo de dominio

Lo que el conector añade al modelo del core: los documentos que guarda. Los términos se definen en el [glosario](./glossary.md).

![Modelo de dominio](./domain-model.svg)

## Documento del inbox

![Estados de un documento del inbox](./entity-states/inbox.svg)

`RECEIVED` solo aparece en un documento guardado sin reserva.

## Documento del outbox

![Estados de un documento del outbox](./entity-states/outbox.svg)

## Reglas de negocio

| ID | Regla | Entidades | Fuente |
| --- | --- | --- | --- |
| RN-001 | Un documento del inbox es único por `serviceId` y `messageId`; uno del outbox, por `messageId` | Documento de inbox, Documento de outbox | `src/setup/event-model.ts:90` |
| RN-002 | Una reserva es un `findOneAndUpdate` que escribe un token nuevo | Lease | `src/store/generic-store.ts:102` |
| RN-003 | Un cambio en el inbox solo se aplica a un documento `PROCESSING` con los mismos `serviceId`, `instanceId` y `fencingToken` | Documento de inbox | `src/store/generic-store.ts:160` |
| RN-004 | Un cambio en el outbox solo se aplica a un documento `PUBLISHING` con el mismo propietario y token | Documento de outbox | `src/store/generic-store.ts:301` |
| RN-005 | Un cambio de estado vacía los campos del lease | Lease | `src/store/generic-store.ts:171` |
| RN-006 | Un error de clave duplicada significa que el evento ya existe | Documento de evento | `src/store/generic-store.ts:38` |
