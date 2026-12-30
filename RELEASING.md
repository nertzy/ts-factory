# Releasing

Releases use explicit stable `v<major>.<minor>.<patch>` versions, curated changelog entries, and immutable `v<version>` tags (prerelease tags such as `v3.0.0-rc.1` are intentionally excluded from `.github/workflows/publish.yml`). Pushing a matching tag runs `.github/workflows/publish.yml`, which stages the package through npm trusted publishing using [staged publishing](https://docs.npmjs.com/staged-publishing/) and then creates a GitHub Release from the matching `CHANGELOG.md` section.

The workflow uses GitHub's OIDC identity with `cache-mode: none` and does not require an npm token. Staging never goes live by itself: after the workflow succeeds, a maintainer reviews and approves the staged version on npmjs.com Staged Packages (or via `npm stage approve <stage-id>`), which requires 2FA. Note the GitHub Release is created when the stage succeeds, so it can exist briefly before npm approval.

## Trusted publisher configuration

Configure npm trusted publishing on npmjs.com under the package's Publishing access settings before tagging:

- **Publisher:** GitHub Actions
- **Repository:** `nertzy/ts-factory`
- **Workflow filename:** `publish.yml`
- **Environment:** *(none)*
- **Scope:** staged publishing only (`npm stage publish`; keep direct `npm publish` disabled)

See <https://docs.npmjs.com/trusted-publishers/>.

## Prepare a release

1. Add a nonempty `## [<version>] - YYYY-MM-DD` section to `CHANGELOG.md`.
2. Update `version` in `package.json` and `package-lock.json` without creating a tag:

   ```bash
   npm version <version> --no-git-tag-version
   ```

3. Run the release checks locally:

   ```bash
   npm ci
   npm run build
   npm test
   npm run pack:check
   node scripts/extract-release-notes.ts <version>
   ```

4. Merge the version and changelog pull request to `main` after CI passes.
5. Verify the intended `main` commit, then create and push a signed annotated `v<version>` tag at that exact commit.

The tag push starts the publish workflow. It rejects a tag that differs from `package.json`, a tag that does not point at the checked-out commit, a missing or empty changelog section, or an npm CLI older than `11.15.0` before staging. After staging succeeds, it creates the corresponding GitHub Release using only that version's changelog section.

Do not move or reuse a pushed release tag. If a release fails after its tag is pushed, fix the problem and release a new version.
