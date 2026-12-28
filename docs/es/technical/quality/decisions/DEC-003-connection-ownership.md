---
id: DEC-003
status: draft
origin: code
sourceOfTruth: code
---

# DEC-003 El conector cierra el cliente de Mongoose

## Contexto

Mongoose mantiene un cliente global que la aplicación también puede usar.

## Decisión

`disconnect()` llama a `mongoose.disconnect()` por defecto. Con `mongo.keepOtherConnections` cierra solo la conexión por defecto. Si Mongoose ya está conectado, el conector usa esa conexión e ignora `mongo.uri`.

## Consecuencias

- Por defecto, también se cierran otras conexiones de la aplicación.
- Una conexión por defecto que abrió la aplicación se cierra en los dos casos.
