# Contributing

Thanks for helping improve ts-factory.

## Development

ts-factory is tested on the active [Node.js LTS releases](https://nodejs.org/en/about/previous-releases) (22.x, 24.x, and 26.x) using each release's bundled npm, as enforced in `.github/workflows/node.js.yml`. Workflow files are linted with [arbitre](https://github.com/jdx/arbitre).

```bash
npm ci
npm run build
npm test
npm pack --dry-run
```

Run `arbitre --strict-exit` after editing files under `.github/`.

Add or update tests for behavior changes. Pull requests should explain the problem, the chosen behavior, and any user-visible documentation changes.

## Reporting bugs and proposing changes

Use [GitHub issues](https://github.com/nertzy/ts-factory/issues) for reproducible bugs and focused proposals. For vulnerabilities, follow [SECURITY.md](SECURITY.md) instead of opening a public issue.
