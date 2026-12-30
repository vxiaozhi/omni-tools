# Releasing

Only the maintainer-controlled tag workflow publishes immutable public frontend
artifacts. Pull requests never receive release credentials. The reviewed
workflow lives in `deploy/workflows/release.yml` and is enabled by a maintainer
with GitHub `workflow` scope under `.github/workflows/`.

## Versioning

Update `package.json` and the tag together. The release workflow refuses a tag
that does not equal `v<package.version>`.

## Artifact contents

`npm run release` runs after a clean `npm run build` and writes:

- `omnitools-frontend-<version>.tar.gz` — complete static MPA, plugin documents,
  protocol schemas, `tools.json`, sitemap, and robots file.
- `.manifest.json` — every file path, byte length, and SHA-256.
- `.sha256` — checksum for the tarball.
- `.sbom.cdx.json` — CycloneDX 1.5 component inventory.
- `.provenance.json` — source commit, build command, Node version, and tarball
  digest.

The tarball is immutable release input. A private embedding server must pin the
version, artifact address, SHA-256, and hostProtocol major version, then verify
the digest before build or startup. It must never follow `latest`.

## Modes

The tarball contains the source tree, not a deployment secret. Do not add
`.env`, credentials, generated deployment config, or private enhancement code
to this repository. The private server builds its own single application image
and ships only the verified public artifact inside it.
