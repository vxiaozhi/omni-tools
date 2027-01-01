# Architecture

OmniTools is a Vite multi-page application with a static host shell and one
sandboxed iframe per plugin.

## Public frontend boundary

The public artifact contains no API client, authentication, account UI, stars,
favorites, sync queue, backend URL, or connected/local fallback mode. It can be
deployed to any static host and served without an application backend.

`scripts/tools.mjs` scans `src/tools/*/manifest.json`, generates static routes,
`tools.json`, `sitemap.xml`, and `robots.txt`, and provides the catalog to Vite.
Adding a plugin never requires editing the host router or build config.

## Routes

The build emits real static directories:

- `/` and `/zh/` — English and Chinese home pages.
- `/tools/<pluginId>` and `/zh/tools/<pluginId>` — localized tool pages.
- `/plugins/<pluginId>/index.html` — sandboxed plugin document.
- `/protocol/` — hostProtocol schemas, declarations, and runtime helpers.
- `/404.html` — static not-found page.

Each host page has static title, description, keywords, canonical, hreflang,
Open Graph tags, and an `<!-- OMNITOOLS_HEAD -->` marker. A private embedding
server may replace that marker and the runtime-config JSON before serving the
page; static assets are never rewritten.

## Plugin runtime

`src/plugin-runtime/` is the only code shared by plugins. It mounts a plugin
inside `PluginRoot`, performs the random-channel handshake, exposes localized
copy, keeps share state in memory, and sends capability requests to the host.
It does not import host React state or access host DOM.

The host creates a random channel, responds to `plugin.ready` with
`host.hello`, and only accepts later messages from the exact iframe window with
that channel. Capability requests are queued in a host tray for explicit user
approval. HostProtocol 1.1 adds bounded Base64 file read/download payloads and
a `camera.record` capability. Camera and microphone streams are created only in
the top-level host permission panel; sandboxed plugin iframes keep `allow=""`
and never receive media devices.

## Host extension slots

The public shell exports framework-agnostic slots:

- `header-actions`
- `tool-actions` with `data-plugin-id`
- `footer-community`

It dispatches `omnitools:host-ready`, `omnitools:slot-ready`, and
`omnitools:slot-cleared` DOM events. A private deployment can mount Custom
Elements into those slots without importing public React internals or reaching
into a plugin iframe.

See [plugin authoring](plugin-authoring.md) and [releasing](releasing.md).
