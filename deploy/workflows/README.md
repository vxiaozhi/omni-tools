# GitHub Actions workflows

These reviewed workflow definitions are kept here because the automation token
used for this pull request does not have GitHub's `workflow` OAuth scope.

Before enabling repository automation, a maintainer with `workflow` scope
should copy the files to:

- `.github/workflows/ci.yml`
- `.github/workflows/release.yml`

The tag workflow is maintainer-only and publishes the immutable frontend
artifact plus its manifest, SHA-256, SBOM, and provenance.
