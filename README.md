# @resilientmq/mongoose-connector

MongoDB inbox and outbox for [`@resilientmq/core`](https://github.com/resilientmq/core) through Mongoose, part of ResilientMQ. ES module only. Node.js 20.19 or later, core 3.x, Mongoose 8 or 9. Delivery is at least once.

```bash
npm install @resilientmq/core@^3 mongoose @resilientmq/mongoose-connector@^3
```

## Documentation

- [Documentation](docs/en/index.md) ([Spanish](docs/es/index.md))
- [First use](docs/en/getting-started/first-use.md)
- [Choose a connector](docs/en/guides/choose-a-connector.md)
- [API](docs/en/reference/api.md) and [data model](docs/en/reference/data-model.md)
- [Compatibility and release lines](docs/en/reference/compatibility.md)
- [Changelog](CHANGELOG.md), [contributing](CONTRIBUTING.md), [security](SECURITY.md), [CI and publishing](.github/workflows/README.md)

## Development

```bash
npm ci
npm run typecheck
npm run test:coverage
MONGODB_URL=mongodb://localhost:27017/resilientmq npm run test:integration
```

## License

[MIT](LICENSE)
