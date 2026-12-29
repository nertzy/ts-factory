# AGENTS.md

Guidance for coding agents working in this repository. Read [CONTRIBUTING.md](CONTRIBUTING.md) too.

## Layout

- `src/`: TypeScript library source (`buildFactory`) and `node:test` specs (`*.spec.ts`).
- `scripts/`: Release and package-contents validation scripts (see [RELEASING.md](RELEASING.md)).
- `dist/`: Generated ESM output, source maps, and declaration files (gitignored; produced by `npm run build`).
- `.github/`: GitHub Actions workflows and Dependabot configuration.

## Commands

```bash
npm ci
npm run build
npm test
npm run pack:check
arbitre --strict-exit
```

## Rules

- Write the failing test first for a behavior change.
- Keep public exports minimal and typed in `src/index.ts`.
- Do not publish packages, push tags, or merge pull requests.
