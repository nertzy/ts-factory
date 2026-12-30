import { readFileSync } from "node:fs";

const [version, changelogPath = "CHANGELOG.md"] = process.argv.slice(2);

if (!version) {
  console.error("Usage: extract-release-notes.ts <version> [changelog]");
  process.exit(1);
}

const lines = readFileSync(changelogPath, "utf8").split(/\r?\n/);
const heading = `## [${version}]`;

function matchFenceOpen(line: string): { char: string; length: number } | null {
  const match = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
  if (!match) return null;
  const marker = match[1];
  const info = match[2];
  if (!marker || info === undefined) return null;
  const char = marker[0];
  if (!char) return null;
  if (char === "`" && info.includes("`")) return null;
  return { char, length: marker.length };
}

function isFenceClose(
  line: string,
  fence: { char: string; length: number },
): boolean {
  const match = /^ {0,3}(`{3,}|~{3,})[ \t]*$/.exec(line);
  if (!match) return false;
  const marker = match[1];
  if (!marker) return false;
  return marker[0] === fence.char && marker.length >= fence.length;
}

let start = -1;
let fence: { char: string; length: number } | null = null;
for (let i = 0; i < lines.length; i += 1) {
  const line = lines[i] ?? "";
  if (fence) {
    if (isFenceClose(line, fence)) fence = null;
    continue;
  }
  const opened = matchFenceOpen(line);
  if (opened) {
    fence = opened;
    continue;
  }
  if (line === heading || line.startsWith(`${heading} - `)) {
    start = i;
    break;
  }
}

if (start === -1) {
  console.error(`No changelog section found for ${version}.`);
  process.exit(1);
}

let nextSection = -1;
let hasContent = false;
fence = null;
for (let i = start + 1; i < lines.length; i += 1) {
  const line = lines[i] ?? "";
  if (fence) {
    if (isFenceClose(line, fence)) {
      fence = null;
    } else if (line.trim()) {
      hasContent = true;
    }
    continue;
  }
  const opened = matchFenceOpen(line);
  if (opened) {
    fence = opened;
    continue;
  }
  if (line.startsWith("## ")) {
    nextSection = i;
    break;
  }
  const trimmed = line.trim();
  if (trimmed && !/^#{1,6}(?:\s|$)/.test(trimmed)) {
    hasContent = true;
  }
}

const section = lines.slice(
  start,
  nextSection === -1 ? undefined : nextSection,
);
while (section.at(-1) === "") section.pop();

if (!hasContent) {
  console.error(`Changelog section for ${version} is empty.`);
  process.exit(1);
}

process.stdout.write(`${section.join("\n")}\n`);
