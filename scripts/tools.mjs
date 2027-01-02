import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const TOOLS_DIR = path.join(ROOT, "src", "tools");
export const GENERATED_DIR = path.join(ROOT, ".omnitools");
export const HOST_PROTOCOL_VERSION = "1.1.0";
export const PLUGIN_SCHEMA_VERSION = 1;
export const SITE_ORIGIN = (
  process.env.OMNITOOLS_SITE_ORIGIN ?? "https://omnitools.dev"
).replace(/\/+$/, "");
const ALLOWED_CAPABILITIES = new Set([
  "file.read",
  "clipboard.write",
  "download.create",
  "camera.record"
]);
const LOCALES = ["en", "zh"];
const pluginIdPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const semverPattern =
  /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function pluginRoots() {
  const extras = (process.env.OMNITOOLS_EXTRA_TOOL_ROOTS ?? "")
    .split(path.delimiter)
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => path.resolve(ROOT, item));
  return [TOOLS_DIR, ...extras];
}

export function validateManifest(manifest, directoryName) {
  const errors = [];
  if (!manifest || typeof manifest !== "object" || Array.isArray(manifest)) {
    return ["manifest must be an object"];
  }
  if (manifest.schemaVersion !== PLUGIN_SCHEMA_VERSION) {
    errors.push("schemaVersion must be 1");
  }
  if (
    typeof manifest.hostProtocol !== "string" ||
    !/^1\.\d+\.\d+$/.test(manifest.hostProtocol)
  ) {
    errors.push("hostProtocol must be compatible with hostProtocol 1.x");
  }
  if (
    manifest.pluginId !== directoryName ||
    !pluginIdPattern.test(manifest.pluginId ?? "")
  ) {
    errors.push(`pluginId must match directory name and use kebab-case (${directoryName})`);
  }
  if (typeof manifest.version !== "string" || !semverPattern.test(manifest.version)) {
    errors.push("version must be semantic version");
  }
  if (manifest.entry !== `/plugins/${manifest.pluginId}/index.html`) {
    errors.push("entry must be /plugins/<pluginId>/index.html");
  }
  if (typeof manifest.category !== "string" || !manifest.category.trim()) {
    errors.push("category is required");
  }
  if (
    !Array.isArray(manifest.tags) ||
    !manifest.tags.every((tag) => typeof tag === "string" && tag.trim())
  ) {
    errors.push("tags must be a string array");
  }
  if (typeof manifest.icon !== "string" || !manifest.icon.trim()) {
    errors.push("icon is required");
  }
  if (typeof manifest.featured !== "boolean") {
    errors.push("featured must be a boolean");
  }
  if (!Number.isInteger(manifest.sortOrder)) {
    errors.push("sortOrder must be an integer");
  }
  if (
    !Array.isArray(manifest.capabilities) ||
    !manifest.capabilities.every((capability) => ALLOWED_CAPABILITIES.has(capability)) ||
    new Set(manifest.capabilities).size !== manifest.capabilities.length
  ) {
    errors.push(
      "capabilities must contain unique file.read, clipboard.write, download.create or camera.record values"
    );
  }
  for (const locale of LOCALES) {
    const copy = manifest.i18n?.[locale];
    if (
      !copy ||
      typeof copy.name !== "string" ||
      !copy.name.trim() ||
      typeof copy.description !== "string" ||
      !copy.description.trim() ||
      typeof copy.help !== "string" ||
      !copy.help.trim()
    ) {
      errors.push(`i18n.${locale} requires name, description and help`);
    }
  }
  if (manifest.seo !== undefined) {
    if (!manifest.seo || typeof manifest.seo !== "object" || Array.isArray(manifest.seo)) {
      errors.push("seo must be an object when present");
    } else {
      for (const [locale, copy] of Object.entries(manifest.seo)) {
        if (
          !LOCALES.includes(locale) ||
          !copy ||
          typeof copy.title !== "string" ||
          typeof copy.description !== "string"
        ) {
          errors.push(`seo.${locale} requires title and description`);
        }
      }
    }
  }
  return errors;
}

export function discoverTools() {
  const tools = [];
  const seen = new Set();
  for (const root of pluginRoots()) {
    if (!fs.existsSync(root)) continue;
    const entries = fs
      .readdirSync(root, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"));
    for (const entry of entries) {
      const dir = path.join(root, entry.name);
      const manifestPath = path.join(dir, "manifest.json");
      if (!fs.existsSync(manifestPath)) {
        throw new Error(`Plugin directory ${dir} is missing manifest.json`);
      }
      const manifest = readJson(manifestPath);
      const errors = validateManifest(manifest, entry.name);
      if (errors.length) {
        throw new Error(`Invalid manifest at ${manifestPath}:\n- ${errors.join("\n- ")}`);
      }
      if (seen.has(manifest.pluginId)) {
        throw new Error(`Duplicate pluginId: ${manifest.pluginId}`);
      }
      for (const required of ["Tool.tsx", "logic.ts", "messages.json"]) {
        if (!fs.existsSync(path.join(dir, required))) {
          throw new Error(`Plugin ${manifest.pluginId} is missing ${required}`);
        }
      }
      seen.add(manifest.pluginId);
      tools.push({ dir, manifest });
    }
  }
  return tools.sort((a, b) => a.manifest.pluginId.localeCompare(b.manifest.pluginId));
}

export function toCatalogPlugin(tool) {
  const manifest = tool.manifest;
  return {
    pluginId: manifest.pluginId,
    version: manifest.version,
    category: manifest.category,
    tags: manifest.tags,
    icon: manifest.icon,
    featured: manifest.featured,
    sortOrder: manifest.sortOrder,
    capabilities: manifest.capabilities,
    i18n: manifest.i18n,
    ...(manifest.seo ? { seo: manifest.seo } : {})
  };
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function relativeImport(fromFile, targetFile) {
  let relative = path.relative(path.dirname(fromFile), targetFile).replaceAll("\\", "/");
  if (!relative.startsWith(".")) relative = `./${relative}`;
  return relative.replace(/\.(tsx?|jsx?)$/, "");
}

function seoFor(manifest, locale) {
  const copy = manifest?.i18n?.[locale] ?? manifest?.i18n?.en;
  const seo = manifest?.seo?.[locale] ?? manifest?.seo?.en;
  if (manifest) {
    return {
      title: `${seo?.title ?? copy.name} · OmniTools`,
      description: seo?.description ?? copy.description,
      keywords: seo?.keywords ?? manifest.tags
    };
  }
  return locale === "zh"
    ? {
        title: "OmniTools — 浏览器本地工具集",
        description: "运行在隔离沙箱中的本地优先在线工具集合。",
        keywords: ["在线工具", "开发者工具", "本地计算"]
      }
    : {
        title: "OmniTools — Private browser tools",
        description: "Local-first browser utilities that run in isolated sandboxes.",
        keywords: ["online tools", "developer tools", "local first"]
      };
}

function canonicalFor(pluginId, locale) {
  const pathName = pluginId
    ? `${locale === "zh" ? "/zh" : ""}/tools/${pluginId}`
    : locale === "zh"
      ? "/zh/"
      : "/";
  return `${SITE_ORIGIN}${pathName}`;
}

function hostHtml({ locale, manifest, routeKey }) {
  const seo = seoFor(manifest, locale);
  const canonical = canonicalFor(manifest?.pluginId ?? null, locale);
  const englishCanonical = canonicalFor(manifest?.pluginId ?? null, "en");
  const chineseCanonical = canonicalFor(manifest?.pluginId ?? null, "zh");
  const csp = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "media-src 'self' blob:",
    "connect-src 'none'",
    "frame-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "frame-ancestors 'none'",
    "form-action 'none'"
  ].join("; ");
  return `<!doctype html>
<html lang="${locale === "zh" ? "zh-CN" : "en"}" data-omnitools-route="${routeKey}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta data-omnitools-csp http-equiv="Content-Security-Policy" content="${escapeHtml(csp)}" />
    <title data-omnitools-title>${escapeHtml(seo.title)}</title>
    <meta data-omnitools-description name="description" content="${escapeHtml(seo.description)}" />
    <meta data-omnitools-keywords name="keywords" content="${escapeHtml(seo.keywords.join(", "))}" />
    <link data-omnitools-canonical rel="canonical" href="${escapeHtml(canonical)}" />
    <link data-omnitools-hreflang="en" rel="alternate" hreflang="en" href="${escapeHtml(englishCanonical)}" />
    <link data-omnitools-hreflang="zh-CN" rel="alternate" hreflang="zh-CN" href="${escapeHtml(chineseCanonical)}" />
    <link data-omnitools-hreflang="x-default" rel="alternate" hreflang="x-default" href="${escapeHtml(englishCanonical)}" />
    <meta data-omnitools-og="title" property="og:title" content="${escapeHtml(seo.title)}" />
    <meta data-omnitools-og="description" property="og:description" content="${escapeHtml(seo.description)}" />
    <meta property="og:type" content="website" />
    <meta data-omnitools-og="url" property="og:url" content="${escapeHtml(canonical)}" />
    <link rel="icon" type="image/svg+xml" href="/assets/brand/omnitools-mark.svg" />
    <link rel="icon" type="image/x-icon" href="/assets/brand/favicon.ico" sizes="any" />
    <link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png" />
    <link rel="manifest" href="/assets/brand/site.webmanifest.json" />
    <meta name="theme-color" content="#176FCA" />
    <!-- OMNITOOLS_HEAD -->
  </head>
  <body>
    <script id="omnitools-runtime-config" type="application/json">null</script>
    <div id="root"></div>
    <script type="module" src="/src/entries/app.tsx"></script>
  </body>
</html>
`;
}

function pluginHtml(manifest) {
  const en = manifest.i18n.en;
  const csp = [
    "default-src 'none'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "img-src data:",
    "font-src 'none'",
    "connect-src 'none'",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'"
  ].join("; ");
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="Content-Security-Policy" content="${escapeHtml(csp)}" />
    <meta name="referrer" content="no-referrer" />
    <title>${escapeHtml(en.name)} · OmniTools Plugin</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/.omnitools/plugin-entries/${manifest.pluginId}/main.tsx"></script>
  </body>
</html>
`;
}

function writeFile(target, content) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
}

export function ensureToolArtifacts() {
  const tools = discoverTools();
  fs.rmSync(GENERATED_DIR, { recursive: true, force: true });

  const publicRoot = path.join(ROOT, "public");
  fs.mkdirSync(publicRoot, { recursive: true });
  const catalog = tools.map(toCatalogPlugin);
  writeFile(
    path.join(publicRoot, "tools.json"),
    `${JSON.stringify(
      {
        schemaVersion: PLUGIN_SCHEMA_VERSION,
        hostProtocol: HOST_PROTOCOL_VERSION,
        generatedAt: process.env.SOURCE_DATE_EPOCH
          ? new Date(Number(process.env.SOURCE_DATE_EPOCH) * 1000).toISOString()
          : "1970-01-01T00:00:00.000Z",
        plugins: catalog
      },
      null,
      2
    )}\n`
  );

  for (const tool of tools) {
    const { manifest, dir } = tool;
    const entryDir = path.join(GENERATED_DIR, "plugin-entries", manifest.pluginId);
    const mainFile = path.join(entryDir, "main.tsx");
    const toolImport = relativeImport(mainFile, path.join(dir, "Tool.tsx"));
    const runtimeImport = relativeImport(
      mainFile,
      path.join(ROOT, "src", "plugin-runtime", "bootstrap.tsx")
    );
    writeFile(path.join(entryDir, "index.html"), pluginHtml(manifest));
    writeFile(
      mainFile,
      `import Tool from "${toolImport}";
import { mountPlugin } from "${runtimeImport}";

mountPlugin(${JSON.stringify(manifest.pluginId)}, Tool);
`
    );
  }

  writeFile(
    path.join(GENERATED_DIR, "routes", "home", "index.html"),
    hostHtml({ locale: "en", manifest: null, routeKey: "route-home" })
  );
  writeFile(
    path.join(GENERATED_DIR, "routes", "zh-home", "index.html"),
    hostHtml({ locale: "zh", manifest: null, routeKey: "route-zh-home" })
  );
  writeFile(
    path.join(GENERATED_DIR, "routes", "not-found", "index.html"),
    hostHtml({ locale: "en", manifest: null, routeKey: "route-404" })
  );
  for (const tool of tools) {
    const { manifest } = tool;
    writeFile(
      path.join(GENERATED_DIR, "routes", "tool", manifest.pluginId, "index.html"),
      hostHtml({
        locale: "en",
        manifest,
        routeKey: `route-tool-${manifest.pluginId}`
      })
    );
    writeFile(
      path.join(GENERATED_DIR, "routes", "zh-tool", manifest.pluginId, "index.html"),
      hostHtml({
        locale: "zh",
        manifest,
        routeKey: `route-tool-zh-${manifest.pluginId}`
      })
    );
  }

  const sitemapPaths = ["/", "/zh/"];
  for (const tool of tools) {
    sitemapPaths.push(`/tools/${tool.manifest.pluginId}`);
    sitemapPaths.push(`/zh/tools/${tool.manifest.pluginId}`);
  }
  writeFile(
    path.join(publicRoot, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapPaths
  .map(
    (item) =>
      `  <url><loc>${escapeHtml(`${SITE_ORIGIN}${item}`)}</loc></url>`
  )
  .join("\n")}
</urlset>
`
  );
  writeFile(
    path.join(publicRoot, "robots.txt"),
    `User-agent: *\nAllow: /\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`
  );
  return tools;
}

export function generatedRouteEntries(tools) {
  return {
    "route-home": path.join(GENERATED_DIR, "routes", "home", "index.html"),
    "route-zh-home": path.join(GENERATED_DIR, "routes", "zh-home", "index.html"),
    "route-404": path.join(GENERATED_DIR, "routes", "not-found", "index.html"),
    ...Object.fromEntries(
      tools.flatMap(({ manifest }) => [
        [
          `route-tool-${manifest.pluginId}`,
          path.join(GENERATED_DIR, "routes", "tool", manifest.pluginId, "index.html")
        ],
        [
          `route-tool-zh-${manifest.pluginId}`,
          path.join(GENERATED_DIR, "routes", "zh-tool", manifest.pluginId, "index.html")
        ]
      ])
    )
  };
}

export function generatedPluginEntries(tools) {
  return Object.fromEntries(
    tools.map(({ manifest }) => [
      `plugin-${manifest.pluginId}`,
      path.join(GENERATED_DIR, "plugin-entries", manifest.pluginId, "index.html")
    ])
  );
}

export function htmlOutputTargets(tools) {
  return {
    "route-home": "index.html",
    "route-zh-home": "zh/index.html",
    "route-404": "404.html",
    ...Object.fromEntries(
      tools.flatMap(({ manifest }) => [
        [`route-tool-${manifest.pluginId}`, `tools/${manifest.pluginId}/index.html`],
        [
          `route-tool-zh-${manifest.pluginId}`,
          `zh/tools/${manifest.pluginId}/index.html`
        ],
        [`plugin-${manifest.pluginId}`, `plugins/${manifest.pluginId}/index.html`]
      ])
    )
  };
}
