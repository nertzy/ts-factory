# Changelog

Notable changes to `ts-factory` are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [3.0.0] - 2026-12-30

### Changed

- **Breaking:** Published `ts-factory` as an ES module (`"type": "module"`, `"exports"` map, `es2022` compilation target), replacing CommonJS output and legacy top-level `"main"` / `"types"` fields. CommonJS consumers on Node.js 22.12+ / 24 / 26 can still load it through native `require(esm)`.
- Added JavaScript source maps (`dist/*.js.map`) to the published package alongside compiled ESM output and TypeScript declarations.
- Restricted published npm package contents with a `package.json` `"files"` allowlist.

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
