# Security model

OmniTools treats every plugin as untrusted code.

## Sandbox boundary

- A plugin is loaded in an iframe with `sandbox="allow-scripts"` and no
  `allow-same-origin`, forms, popups, downloads, or top-navigation permission.
- Its document receives an opaque origin, so host DOM, cookies, `localStorage`,
  `sessionStorage`, and same-origin privileged APIs are unavailable.
- Each plugin document uses a content hash CSP for its inline script and blocks
  scripts, styles, frames, fonts, and network connections outside that hash.
- The host verifies postMessage traffic against the exact iframe window, plugin
  id, protocol version, handshake channel, and pending request id.

## Capabilities

Only three capabilities exist in hostProtocol 1.x:

- `file.read` — the user explicitly chooses a local file in a host-rendered
  control. The host returns text content and never uploads it.
- `clipboard.write` — the user explicitly approves a copy request in the host.
- `download.create` — the user explicitly approves a download in the host.

Undeclared, malformed, oversized, or non-user-mediated requests are rejected.
The host enforces payload limits and filename/MIME allowlists.

## Sharing

Tool input and results stay in the iframe's memory. URL fragments are written
only after an explicit “Generate state link” action, are bounded to 32 KiB, and
carry a schema version plus plugin id. Social share links always use the
canonical tool URL without input, output, or state fragment.

Report security issues privately to the repository maintainer. Do not attach
real secrets, production cookies, or private deployment files to an issue.
