import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";

function runExtract(lines: string[], version: string) {
  const dir = mkdtempSync(join(tmpdir(), "extract-release-notes-"));
  const file = join(dir, "CHANGELOG.md");
  writeFileSync(file, `${lines.join("\n")}\n`, "utf8");
  try {
    return execFileSync(
      process.execPath,
      ["scripts/extract-release-notes.ts", version, file],
      { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("extract-release-notes.ts", () => {
  it("extracts a dated version section", () => {
    const out = runExtract(
      [
        "# Changelog",
        "",
        "## [Unreleased]",
        "",
        "## [3.0.0] - 2026-12-30",
        "",
        "### Changed",
        "",
        "- Switched to ES modules.",
        "",
        "## [2.0.1] - 2020-03-22",
        "",
        "- Earlier release.",
      ],
      "3.0.0",
    );
    assert.equal(
      out,
      [
        "## [3.0.0] - 2026-12-30",
        "",
        "### Changed",
        "",
        "- Switched to ES modules.",
        "",
      ].join("\n"),
    );
  });

  it("ignores ## headings inside backtick and tilde fenced code blocks", () => {
    const out = runExtract(
      [
        "# Changelog",
        "",
        "## [3.0.0] - 2026-12-30",
        "",
        "### Changed",
        "",
        "- Example markdown:",
        "",
        "\`\`\`markdown",
        "## Not a release heading",
        "\`\`\`",
        "",
        "~~~markdown",
        "## Still inside a fence",
        "~~~",
        "",
        "- After the fenced examples.",
        "",
        "## [2.0.1] - 2020-03-22",
        "",
        "- Earlier release.",
      ],
      "3.0.0",
    );
    assert.match(out, /## Not a release heading/);
    assert.match(out, /## Still inside a fence/);
    assert.match(out, /- After the fenced examples\./);
    assert.doesNotMatch(out, /2\.0\.1/);
  });

  it("rejects sections that contain only empty subsection headings", () => {
    assert.throws(
      () =>
        runExtract(
          [
            "# Changelog",
            "",
            "## [3.0.0] - 2026-12-30",
            "",
            "### Added",
            "",
            "### Fixed",
            "",
            "## [2.0.1] - 2020-03-22",
            "",
            "- Earlier release.",
          ],
          "3.0.0",
        ),
      /Changelog section for 3\.0\.0 is empty\./,
    );
  });

  it("rejects a missing version", () => {
    assert.throws(
      () =>
        runExtract(
          ["# Changelog", "", "## [2.0.1] - 2020-03-22", "", "- Earlier release."],
          "3.0.0",
        ),
      /No changelog section found for 3\.0\.0\./,
    );
  });
});
