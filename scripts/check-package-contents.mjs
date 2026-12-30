import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

const expectedFiles = [
  "LICENSE",
  "README.md",
  "dist/buildFactory.d.ts",
  "dist/buildFactory.js",
  "dist/buildFactory.js.map",
  "dist/index.d.ts",
  "dist/index.js",
  "dist/index.js.map",
  "package.json",
];
const pack = JSON.parse(
  execFileSync("npm", ["pack", "--dry-run", "--json"], {
    encoding: "utf8",
  }),
);
const [{ files }] = Array.isArray(pack) ? pack : Object.values(pack);
const actualFiles = files.map(({ path }) => path).sort();

assert.deepEqual(actualFiles, expectedFiles);
console.log(`Package contents match: ${actualFiles.join(", ")}`);
