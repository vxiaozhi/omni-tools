English | [简体中文](README.zh-CN.md)

# OmniTools

OmniTools is a local-first collection of browser utilities built with Vite MPA, React, TypeScript, and Tailwind CSS. All tool calculations run in the browser. The Go service is only used for catalog metadata, authentication, stars, favorites, SEO configuration, and custom-tool moderation.

## Local development

Requirements: Node.js 22+.

```bash
npm ci
npm run dev
```

The frontend is fully usable without the Go backend. When `/api/v1/bootstrap` is unavailable, it loads the generated `public/tools.json` catalog and keeps stars, favorites, demo login, and custom template tools in `localStorage`.

To run the connected stack with PostgreSQL and the sibling `omni-tools-server` checkout:

```bash
docker compose up --build
```

Open `http://localhost:8088`. Copy `.env.example` to `.env` and replace the development administrator password before exposing the stack.

## Tool architecture

Each tool is physically isolated under `src/tools/<slug>/` and contains:

- `meta.json` — slug, category, tags, icon, localized name/description/help, and optional SEO.
- `logic.ts` and `logic.test.ts` — pure browser-side logic and tests.
- `Tool.tsx` — the React UI.
- `messages.json` — tool-local English and Chinese UI strings.

`scripts/tools.mjs` scans those directories. Vite uses the scan to generate the local catalog and one HTML/React entry per tool, so adding a tool never requires editing routes or the main build configuration.

```bash
npm run build
npm run build:tool -- json-viewer
```

The full build writes semantic paths under `dist/tools/<slug>/`. A single-tool build writes a self-contained `dist-single/<slug>/index.html` plus hashed assets for incremental deployment.

## Core behavior

- Home search, category filtering, favorites, and Star-descending order run against the in-memory catalog.
- Catalogs above 500 tools progressively mount 24 cards at a time; the included 600-item test verifies this threshold.
- Tool state is encoded into the `s` query parameter. Copy and social sharing use the current URL.
- `/tools/<slug>` is reserved for system tools; `/u/tools/<uuid>` is reserved for user-created template tools.
- Tool pages include return navigation, help, Star/favorite controls, and X/Telegram/Discord sharing.
- Server metadata supplies SEO/Open Graph values, community links, and optional Umami configuration.

## Verification

```bash
npm run lint
npm test
npm run build
npm run build:tool -- json-viewer
```

The ready-to-enable GitHub Actions workflow is in `deploy/github-actions-ci.yml`.
Copy it to `.github/workflows/ci.yml` from an account/token with `workflow`
scope when enabling repository automation.

See `deploy/nginx.conf` and `compose.yaml` for the production MPA fallback, API proxy, and local PostgreSQL stack.

## License

GPL-3.0. The initial tool concepts migrate behavior from `it-tools` (GPL-3.0); retain upstream attribution when copying or adapting code.
