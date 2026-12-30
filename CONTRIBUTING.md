# Contributing

OmniTools is a static, manifest-driven plugin host. The public repository must
remain independent of any private deployment, account system, database, or
backend service.

## Development

```bash
npm ci
npm run dev
```

Before opening a pull request, run:

```bash
npm run lint
npm test
npm run build
npm run verify:extension
npm run build:tool -- json-viewer
npx playwright test
```

## Plugin contributions

Each plugin lives in `src/tools/<pluginId>/` and contains:

- `manifest.json` — the only source of identity, entry path, category, tags,
  icon, base display order, capabilities, and localized copy.
- `Tool.tsx` — the plugin UI.
- `logic.ts` and `logic.test.ts` — pure browser-side logic and tests.
- `messages.json` — plugin-local UI copy.

Do not add backend calls, host-page DOM access, cookies, persistent storage, or
network access to a plugin. Use the `@omnitools/host-protocol` SDK for explicit
capability requests. See [plugin authoring](docs/plugin-authoring.md).

## License and sign-off

Contributions are accepted under GPL-3.0-or-later. Every commit must include the
Developer Certificate of Origin trailer:

```text
Signed-off-by: Your Name <you@example.com>
```

Use `git commit -s` to add it automatically. CI verifies the trailer against
`DCO`. Never remove an upstream copyright or license notice when migrating a
tool from `it-tools` or another compatible project.

## Pull requests

Include the commands you ran, their results, and any browser or security
checks. Keep one pull request focused on one coherent change. Do not include
generated `dist/`, `release/`, credentials, or private deployment files.
