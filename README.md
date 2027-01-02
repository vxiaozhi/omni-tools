English | [简体中文](README.zh-CN.md)

# OmniTools

OmniTools is a static, local-first collection of browser utilities built with
Vite MPA, React, TypeScript, and Tailwind CSS. The public site has no backend
dependency: every route is a real static page, and every tool runs in a
strictly isolated sandboxed iframe.

## Quick start

Requirements: Node.js 22+.

```bash
npm ci
npm run dev
```

Production static output:

```bash
npm run build
npm run preview
```

The build emits `dist/` with real directories for `/`, `/zh/`,
`/tools/<pluginId>`, `/zh/tools/<pluginId>`, plugin documents under
`/plugins/`, protocol schemas under `/protocol/`, `sitemap.xml`, and
`robots.txt`. It can be deployed directly to a static host without rewrite
rules or an application server.

## Architecture

- `src/tools/<pluginId>/` is a self-contained plugin: `manifest.json`, UI,
  pure logic, tests, and localized messages.
- `manifest.json` is the single source of identity, category, tags, icon,
  capabilities, entry path, localized copy, and base order.
- Plugins are untrusted code in `<iframe sandbox="allow-scripts">` with an
  opaque origin and a content-hash CSP. Network access, host DOM, cookies,
  storage, popups, forms, downloads, and top navigation are unavailable.
- Four host-mediated capabilities exist: `file.read`, `clipboard.write`,
  `download.create`, and `camera.record` (hostProtocol 1.1). File reads and
  downloads support bounded UTF-8 and Base64 payloads. The host shows an
  explicit approval tray and requires a user action before completing any
  request; camera and microphone access stays in the host page because plugin
  iframes keep `allow=""`.
- Input and output stay in memory. Only an explicit “Generate state link”
  action writes a bounded, versioned payload to the URL fragment. Social links
  always use the canonical tool URL.
- The host exports framework-agnostic extension slots and DOM events. A private
  embedding server can mount Custom Elements without importing host React code
  or accessing plugin iframes.

Read [the architecture](docs/architecture.md) and
[plugin authoring guide](docs/plugin-authoring.md) for the full contract.

## First-party tools

The catalog contains 586 pure-browser utilities across development, text,
data, converters, encoding, security, network tooling, time, math, finance,
business, design, generators, images and media, productivity, AI prompts,
health, life, education, and fun. It includes the original six OmniTools
utilities, the remaining 80 utilities migrated from it-tools, and 500
independently implemented tools selected from the VXIA-15 reference sources.

## Verification

```bash
npm run lint
npm test
npm run build
npm run verify:extension
npm run build:tool -- json-viewer
npx playwright test
npm run release
```

`verify:extension` builds a CI-only fixture plugin without editing host route
or build code. Playwright verifies real static routes, opaque-origin isolation,
CSP/network blocking, explicit capability approval for file/clipboard/download
and camera capture, and explicit-only share state.

## Release and supply chain

The reviewed tag workflow in `deploy/workflows/release.yml` is maintainer-only
and publishes an immutable tarball with file manifest, SHA-256, CycloneDX SBOM,
and build provenance. A maintainer with GitHub `workflow` scope enables it
under `.github/workflows/`. Private deployments pin the version, address,
digest, and hostProtocol major version; they never follow `latest`.

See [releasing](docs/releasing.md).

## Contributing and license

Contributions use GPL-3.0-or-later and require a DCO `Signed-off-by` trailer.
See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

The migrated tool behaviors are adapted from
[it-tools](https://github.com/CorentinTh/it-tools), Copyright Corentin
Thomasset and contributors, under GPL-3.0-or-later. Preserve upstream notices
when adding migrated tools.
