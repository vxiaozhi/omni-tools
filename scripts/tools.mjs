import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const TOOLS_DIR = path.join(ROOT, "src", "tools");
export const GENERATED_DIR = path.join(ROOT, ".omnitools");

const DEFAULT_SITE = {
  seo: {
    en: {
      title: "OmniTools — Private browser tools",
      description: "Fast, private developer and everyday utilities that run entirely in your browser.",
      keywords: ["online tools", "developer tools", "local first"]
    },
    zh: {
      title: "OmniTools — 浏览器本地工具集",
      description: "快速、隐私友好的开发者与日常工具，所有计算都在浏览器本地完成。",
      keywords: ["在线工具", "开发者工具", "本地计算"]
    }
  },
  community: {
    x: "https://x.com/omnitools",
    telegram: "https://t.me/omnitools",
    discord: "https://discord.gg/omnitools"
  },
  umami: { scriptUrl: "", websiteId: "" }
};

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function assertMeta(meta, dirName) {
  if (!meta || meta.slug !== dirName) {
    throw new Error(`Tool ${dirName} must have meta.json with matching slug`);
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(meta.slug)) {
    throw new Error(`Invalid tool slug: ${meta.slug}`);
  }
  if (!meta.category || !Array.isArray(meta.tags) || !meta.icon) {
    throw new Error(`Tool ${meta.slug} requires category, tags and icon`);
  }
  for (const locale of ["en", "zh"]) {
    const copy = meta.i18n?.[locale];
    if (!copy?.name || !copy?.description || !copy?.help) {
      throw new Error(`Tool ${meta.slug} requires en and zh name, description and help`);
    }
  }
}

export function discoverTools() {
  if (!fs.existsSync(TOOLS_DIR)) return [];
  return fs
    .readdirSync(TOOLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
    .map((entry) => {
      const metaPath = path.join(TOOLS_DIR, entry.name, "meta.json");
      if (!fs.existsSync(metaPath)) {
        throw new Error(`Tool directory ${entry.name} is missing meta.json`);
      }
      const meta = readJson(metaPath);
      assertMeta(meta, entry.name);
      for (const required of ["Tool.tsx", "logic.ts", "messages.json"]) {
        if (!fs.existsSync(path.join(TOOLS_DIR, entry.name, required))) {
          throw new Error(`Tool ${entry.name} is missing ${required}`);
        }
      }
      return meta;
    })
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

function toCatalogTool(meta) {
  return {
    kind: "system",
    slug: meta.slug,
    path: `/tools/${meta.slug}`,
    category: meta.category,
    tags: meta.tags,
    icon: meta.icon,
    featured: Boolean(meta.featured),
    starCount: 0,
    i18n: meta.i18n,
    seo: meta.seo ?? null
  };
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function ensureToolArtifacts() {
  const tools = discoverTools();
  fs.mkdirSync(path.join(ROOT, "public"), { recursive: true });
  const localCatalog = {
    version: "local",
    generatedAt: "local",
    site: DEFAULT_SITE,
    systemTools: tools.map(toCatalogTool),
    userTools: []
  };
  fs.writeFileSync(path.join(ROOT, "public", "tools.json"), `${JSON.stringify(localCatalog, null, 2)}\n`);

  fs.rmSync(GENERATED_DIR, { recursive: true, force: true });
  for (const meta of tools) {
    const dir = path.join(GENERATED_DIR, "entries", meta.slug);
    fs.mkdirSync(dir, { recursive: true });
    const en = meta.i18n.en;
    const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${escapeHtml(en.description)}" />
    <meta name="keywords" content="${escapeHtml(meta.tags.join(", "))}" />
    <meta property="og:title" content="${escapeHtml(en.name)} · OmniTools" />
    <meta property="og:description" content="${escapeHtml(en.description)}" />
    <title>${escapeHtml(en.name)} · OmniTools</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/.omnitools/entries/${meta.slug}/main.tsx"></script>
  </body>
</html>
`;
    fs.writeFileSync(path.join(dir, "index.html"), html);
    fs.writeFileSync(
      path.join(dir, "main.tsx"),
      `import React from "react";
import { createRoot } from "react-dom/client";
import meta from "/src/tools/${meta.slug}/meta.json";
import Tool from "/src/tools/${meta.slug}/Tool";
import { I18nProvider } from "/src/framework/i18n";
import { CatalogProvider } from "/src/framework/store";
import { ToolPage } from "/src/framework/tool-page";
import "/src/styles.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <I18nProvider>
      <CatalogProvider>
        <ToolPage meta={meta as never}>
          <Tool />
        </ToolPage>
      </CatalogProvider>
    </I18nProvider>
  </React.StrictMode>
);
`
    );
  }
  return tools;
}

export function generatedToolEntries(tools) {
  return Object.fromEntries(
    tools.map((tool) => [
      `tool-${tool.slug}`,
      path.join(GENERATED_DIR, "entries", tool.slug, "index.html")
    ])
  );
}
