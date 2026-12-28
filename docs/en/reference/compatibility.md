---
title: Compatibility
summary: Supported versions and release lines.
order: 50
---

| What | Versions |
|---|---|
| Node.js | `>=20.19`. CI runs 20.19, 22 and 24 |
| `@resilientmq/core` | `^3.0.0` |
| `mongoose` | `>=8 <10`. CI runs integration tests with 8.24.4 and 9.9.4 |
| MongoDB | CI runs 8.0 |
| Module format | ES modules with TypeScript declarations |

| Branch | Package line | Purpose |
|---|---|---|
| `release/core-1.x` | 1.x | Core 1 contract |
| `release/core-2.x` | 2.x | Core 2 contract |
| `release/core-3.x` | 3.x | Leases and fencing |

The peer dependency rejects other core versions on purpose. Do not widen the range: the older contracts give weaker guarantees. Upgrade one major at a time. See [Upgrade](page:guides/upgrade).
