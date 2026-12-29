---
id: RQ
status: draft
origin: code
sourceOfTruth: code
---

# Catálogo de requisitos

## Funcionales

| ID | Requisito | Prioridad | Origen | Confirmado por | Casos de uso |
| --- | --- | --- | --- | --- | --- |
| RF-001 | Reservar y registrar los eventos consumidos | Obligatorio | código | código publicado | consumeWithInbox |
| RF-002 | Guardar, reservar y cerrar los eventos a publicar | Obligatorio | código | código publicado | publishWithOutbox |
| RF-003 | Admitir un modelo y un serializador de la aplicación | Obligatorio | código | código publicado | useOwnModel |
| RF-004 | Dar modelos por defecto con sus índices | Obligatorio | código | código publicado | createIndexes |

## No funcionales

| ID | Atributo de calidad | Requisito | Medida | Prioridad |
| --- | --- | --- | --- | --- |
| RNF-001 | Fiabilidad | Solo el dueño del token cambia un documento reservado (RN-003, RN-004) | Pruebas unitarias del store | Obligatorio |
| RNF-002 | Portabilidad | Node.js 20.19+, Mongoose 8 / 9 | La integración continua usa las dos versiones mayores de Mongoose | Obligatorio |
