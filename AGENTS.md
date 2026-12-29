# AGENTS.md

Guidance for coding agents working in this repository. Read [CONTRIBUTING.md](CONTRIBUTING.md) too.

## Layout

- `src/`: TypeScript library source (`buildFactory`) and Jest specs (`*.spec.ts`).
- `dist/`: Compiled CommonJS output and declaration files produced by `npm run build`.
- `.github/`: GitHub Actions workflows and Dependabot configuration.

## Commands

```bash
npm ci
npm run build
npm test
arbitre --strict-exit
```

## Rules

- Write the failing test first for a behavior change.
- Keep public exports minimal and typed in `src/index.ts`.
- Do not publish packages, push tags, or merge pull requests.
