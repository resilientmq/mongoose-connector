# @resilientmq/mongoose-connector

MongoDB inbox and outbox for [`@resilientmq/core`](https://github.com/resilientmq/core) through Mongoose, part of ResilientMQ. ES module only. Node.js 20.19 or later, core 3.x, Mongoose 8 or 9. Delivery is at least once.

```bash
npm install @resilientmq/core@^3 mongoose @resilientmq/mongoose-connector@^3
```

## Documentation

- [Documentation](https://docs.didactika.org/en/packages/resilientmq-mongoose-connector/) ([Spanish](https://docs.didactika.org/es/packages/resilientmq-mongoose-connector/))
- [First use](https://docs.didactika.org/en/packages/resilientmq-mongoose-connector/getting-started/first-use/)
- [Choose a connector](https://docs.didactika.org/en/packages/resilientmq-mongoose-connector/guides/choose-a-connector/)
- [API](https://docs.didactika.org/en/packages/resilientmq-mongoose-connector/reference/api/) and [data model](https://docs.didactika.org/en/packages/resilientmq-mongoose-connector/reference/data-model/)
- [Compatibility and release lines](https://docs.didactika.org/en/packages/resilientmq-mongoose-connector/reference/compatibility/)
- [Technical documentation](https://docs.didactika.org/en/packages/resilientmq-mongoose-connector/technical/)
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
