import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import autoprefixer from "autoprefixer";
import esbuild from "esbuild";
import postcss from "postcss";
import tailwindcss from "tailwindcss";
import tailwindConfig from "../tailwind.config.js";
import { GENERATED_DIR, ROOT, toCatalogPlugin } from "./tools.mjs";

let compiledCssPromise;

async function compiledCss() {
  if (!compiledCssPromise) {
    compiledCssPromise = (async () => {
      const source = fs.readFileSync(path.join(ROOT, "src", "styles.css"), "utf8");
      const config = {
        ...tailwindConfig,
        content: [
          path.join(ROOT, "src/**/*.{ts,tsx}"),
          path.join(ROOT, "fixtures/**/*.{ts,tsx}")
        ]
      };
      const result = await postcss([tailwindcss(config), autoprefixer()]).process(source, {
        from: path.join(ROOT, "src", "styles.css")
      });
      return result.css.replace(/<\/style/gi, "<\\/style");
    })();
  }
  return compiledCssPromise;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

async function buildPluginScript(tool) {
  const entry = path.join(
    GENERATED_DIR,
    "plugin-entries",
    tool.manifest.pluginId,
    "main.tsx"
  );
  if (!fs.existsSync(entry)) {
    throw new Error(`Generated plugin entry is missing: ${entry}`);
  }
  const result = await esbuild.build({
    entryPoints: [entry],
    outdir: path.join(GENERATED_DIR, "plugin-build", tool.manifest.pluginId),
    bundle: true,
    write: false,
    format: "iife",
    platform: "browser",
    target: ["es2022"],
    minify: true,
    legalComments: "none",
    define: {
      "process.env.NODE_ENV": '"production"',
      fetch: "undefined",
      XMLHttpRequest: "undefined",
      WebSocket: "undefined",
      EventSource: "undefined",
      localStorage: "undefined",
      sessionStorage: "undefined"
    },
    loader: {
      ".json": "json"
    },
    alias: {
      tls: path.join(ROOT, "src", "shims", "tls.ts")
    }
  });
  const js = result.outputFiles.find((file) => file.path.endsWith(".js"));
  if (!js) throw new Error(`esbuild produced no script for ${tool.manifest.pluginId}`);
  return js.text.replace(/<\/script/gi, "<\\/script");
}

function pluginDocument(tool, script, css) {
  const hash = crypto.createHash("sha256").update(script, "utf8").digest("base64");
  const csp = [
    "default-src 'none'",
    `script-src 'sha256-${hash}'`,
    "style-src 'unsafe-inline'",
    "img-src data:",
    "font-src 'none'",
    "connect-src 'none'",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'"
  ].join("; ");
  const copy = tool.manifest.i18n.en;
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="Content-Security-Policy" content="${escapeHtml(csp)}" />
    <meta name="referrer" content="no-referrer" />
    <title>${escapeHtml(copy.name)} · OmniTools Plugin</title>
    <style>${css}</style>
  </head>
  <body>
    <div id="root"></div>
    <script>${script}</script>
  </body>
</html>
`;
}

export async function buildPlugins(tools, outDir) {
  const css = await compiledCss();
  const absoluteOut = path.resolve(ROOT, outDir);
  for (const tool of tools) {
    const script = await buildPluginScript(tool);
    const pluginDir = path.join(absoluteOut, "plugins", tool.manifest.pluginId);
    fs.mkdirSync(pluginDir, { recursive: true });
    fs.writeFileSync(
      path.join(pluginDir, "index.html"),
      pluginDocument(tool, script, css)
    );
    fs.writeFileSync(
      path.join(pluginDir, "manifest.json"),
      `${JSON.stringify(tool.manifest, null, 2)}\n`
    );
  }
  return tools.map(toCatalogPlugin);
}
