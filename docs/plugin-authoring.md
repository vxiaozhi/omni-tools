# Plugin authoring

Create `src/tools/<pluginId>/` with `manifest.json`, `Tool.tsx`, `logic.ts`,
`logic.test.ts`, and `messages.json`.

## Manifest

`manifest.json` is the only source of plugin identity and discovery data. The
permanent `pluginId` is also the canonical route segment. Required fields:

- `schemaVersion: 1`, `hostProtocol: "1.x.y"`
- `pluginId`, semantic `version`, and `/plugins/<pluginId>/index.html` entry
- `category`, `tags`, `icon`, `featured`, `sortOrder`
- `capabilities` from `file.read`, `clipboard.write`, `download.create`,
  `camera.record`
- `i18n.en` and `i18n.zh` name, description, help, plus optional per-locale SEO

The JSON Schema is at
`packages/host-protocol/schemas/plugin-manifest.schema.json`.

## Tool UI

Use `usePluginLocale()` for localized copy and `usePluginShareState()` instead
of URL or storage APIs. Use `CopyButton`, `DownloadButton`, `LoadFileButton`,
or `CameraRecorderButton` from `src/plugin-runtime/ui.tsx` for host-mediated
capabilities. Binary file reads and downloads use Base64 payloads with the
host's 10 MB bound. Camera capture always runs in the host permission panel;
plugin iframes keep `allow=""`. Never call `fetch`, `XMLHttpRequest`,
`WebSocket`, `EventSource`,
`localStorage`, `sessionStorage`, `document.cookie`, `window.parent.document`,
or `window.top` from a plugin.

For arbitrary capability requests, use `usePluginCapability`. The host renders
the approval tray; the plugin receives a result only after the user acts.

## Share state

`usePluginShareState` accepts an object fallback and merges validated initial
state received from the host handshake. Input changes never mutate the URL.
When the user explicitly requests a state link, the host asks the plugin for
the current object, enforces the 32 KiB bound, and writes `#state=...`.

## Tests

Add pure logic tests in `logic.test.ts`. CI also runs browser tests for the
sandbox, CSP, message channel, and capability broker. A new plugin should not
require changes to host route code, catalog code, or Vite configuration.
