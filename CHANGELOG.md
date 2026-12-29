# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [3.1.2] - 2026-12-29

### Fixed

- A `Buffer` stored by the default serializer came back as a BSON `Binary`, so an event published
  from the outbox sent it as a base64 string, unlike a direct publication. It now comes back as a
  `Buffer`, also for events already stored, and so do the ones in `properties`.
- The default serializer now stores what `toJSON()` returns, as a direct publication sends it.
  Before, the fields of the object were stored and published, including the ones `toJSON()` leaves
  out. Typed arrays other than `Buffer` are stored as an object keyed by index.

## [3.1.1] - 2026-12-28

### Fixed

- Return from `claimPublishEvent` the event as stored, so that publishing a
  pending identity again sends the content stored first. The direct publication
  now sends what `fromStorageFormat()` returns, as the pending pass does.

## [3.1.0] - 2026-12-28

### Added

- `mongo.keepOtherConnections` and `MongoConnection.disconnect({keepOtherConnections})`
  to close only the default connection. The default stays `false`, which closes
  every connection of the Mongoose client.

### Fixed

- Accept `debug` in the `logLevel` type.

### Documentation

- Rewrite the documentation under `docs/`, in English and Spanish, and shorten the README.

## [3.0.1] - 2026-12-27

### Security

- Update the development dependencies with known vulnerabilities:
  `vite`, `vitest`, `esbuild`, `mongodb` and `semver`.
- No change in the published code or in its dependencies.

## [3.0.0] - 2026-08-28

### Added

- Atomic inbox claims keyed by stable service identity and message ID.
- Expiring consumer and publisher leases with per-claim fencing tokens.
- Distributed, bounded outbox batch claims across competing replicas.
- Fenced completion, delayed release, expired-lease recovery, and persisted
  attempt, timestamp, and error metadata.
- Real MongoDB concurrency tests for exclusive claims and stale-owner rejection.
- Real MongoDB compatibility coverage for Mongoose 8 and Mongoose 9.

### Changed

- Raised the connector package and peer contract to `@resilientmq/core` 3.x.
- Extended the default models and indexes for Core 3 lease-based persistence.
- Updated the professional README and dynamic contributor section for the Core
  3 release line.

## [2.0.0] - 2026-08-28

### Added

- Explicit compatibility with `@resilientmq/core` 2.3.1.
- Native idempotent insertion, exact-status queries, and bulk status updates for
  the Core 2 optimized event-store surface.
### Fixed

- Create a missing package version tag after successful `master` CI and
  explicitly dispatch the OIDC release workflow from that tag.

### Changed

- Raised the connector package and peer contract to the Core 2 major line.
- Standardized the README with package and runtime badges, compatibility and
  lifecycle references, operational guarantees, architecture, documentation
  navigation, and a dynamically generated contributor gallery.

## [1.0.0] - 2026-08-27

### Added

- Explicit compatibility with `@resilientmq/core` 1.2.12 and Mongoose 8–9.
- Object-oriented `MongooseConnector` lifecycle with reusable publisher and
  graceful consumer, publisher, and MongoDB shutdown.
- Serializer-defined event identity and status paths.
- Idempotent inserts, bounded pending queries, status queries, and bulk updates.
- Real MongoDB integration coverage and enforced unit coverage thresholds.
- OIDC release workflow with npm provenance and no long-lived publication token.

### Fixed

- Removed the invalid required `id` field from the default event model.
- Kept consumer and publisher model and serializer configuration isolated.
- Prevented repeated environment setup from leaking active resources.
- Preserved routing keys and AMQP properties in the default model.

### Changed

- Replaced the per-message publisher connection with a long-lived runtime.
- Replaced Jest and the legacy root-level build output with Vitest and a
  package-scoped `dist` export.
- Raised the runtime requirement to Node.js 20.19.

[Unreleased]: https://github.com/resilientmq/mongoose-connector/compare/v3.0.0...HEAD
[3.0.0]: https://github.com/resilientmq/mongoose-connector/compare/v2.0.0...v3.0.0
[2.0.0]: https://github.com/resilientmq/mongoose-connector/compare/v1.0.0...v2.0.0
[1.0.0]: https://github.com/resilientmq/mongoose-connector/releases/tag/v1.0.0
