---
title: Instalación
summary: Qué necesita tu aplicación y cómo instalar, actualizar y quitar el conector.
order: 10
---

## Requisitos

| Qué | Notas |
|---|---|
| Node.js 20.19 o posterior | |
| `@resilientmq/core` 3.x | Dependencia par |
| `mongoose` 8 o 9 | Dependencia par |
| MongoDB | Las pruebas se ejecutan en MongoDB 8.0 |
| RabbitMQ | Para el consumidor y el publicador |

El paquete es solo un módulo ES. Usa `import`. `require('@resilientmq/mongoose-connector')` falla con `ERR_PACKAGE_PATH_NOT_EXPORTED`.

## Instalar

```bash
npm install @resilientmq/core@^3 mongoose @resilientmq/mongoose-connector@^3
```

**Resultado esperado:** `import {MongooseConnector} from '@resilientmq/mongoose-connector'` se resuelve.

## Actualizar

```bash
npm install @resilientmq/mongoose-connector@^3
```

Consulta [Actualizar](page:guides/upgrade) para cambiar de versión mayor.

## Quitar

```bash
npm uninstall @resilientmq/mongoose-connector
```

Las colecciones siguen en MongoDB. Bórralas tú si ya no las necesitas.
