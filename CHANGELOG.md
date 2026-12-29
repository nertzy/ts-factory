# Changelog

Notable changes to `ts-factory` are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Added GitHub Actions CI (`Node.js CI` across Node.js `22.x`, `24.x`, and `26.x`, plus `arbitre` workflow linting) and weekly grouped Dependabot updates for `npm` and `github-actions`.
- Added contributor and repository documentation (`CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`, `AGENTS.md`, `.editorconfig`, and `.markdownlint-cli2.jsonc`).

### Changed

- **Breaking:** Converted the package to ES modules (`"type": "module"` and an `exports` map in `package.json`), compiled with TypeScript `nodenext` targeting ES2022 with source maps, and enabled npm provenance in `publishConfig`.
- Migrated the test suite to Node's built-in `node:test` runner and `node:assert/strict`, removing Jest and its transitive dependencies.
- Stopped tracking generated `dist/` files in git; `npm run build` produces them before publishing and in CI.
- Replaced `.npmignore` with a `files` allowlist in `package.json` so published tarballs include only `dist/`, `LICENSE`, `README.md`, and `package.json`.
- Updated development dependencies and resolved Dependabot security alerts.

### Removed

- Removed the legacy Travis CI configuration and the deprecated `publish` npm script.

## [2.0.1] - 2020-03-22

*(Version `2.0.0` was unpublished; `2.0.1` is the first 2.x release on npm.)*

### Changed

- Replaced `lodash.assign` with native `Object.assign` and raised the TypeScript compilation target from `es5` to `es6`.
- Enabled `strict` TypeScript compilation in `tsconfig.json`.
- Upgraded TypeScript and Jasmine development dependencies and removed `lodash` references from `README.md`.

### Fixed

- Fixed a stray word in the `package.json` description.

### Removed

- Removed the runtime dependency on `lodash.assign`, making `ts-factory` a zero-dependency package.

## [1.0.0] - 2018-02-03

### Added

- Added `buildFactory<T extends object>(defaultObject: T)` returning a typed `(overrides?: Partial<T>) => T` factory function that produces a new object instance on every call, with compiled CommonJS output and TypeScript type declarations in `dist/`.

## [0.0.1] - 2018-02-03

### Added

- Published the initial `ts-factory` package reservation to npm.
