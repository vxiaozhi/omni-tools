import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import {
  discoverTools,
  ensureToolArtifacts,
  generatedRouteEntries,
  htmlOutputTargets,
  ROOT,
  toCatalogPlugin
} from "./scripts/tools.mjs";
import { buildPlugins } from "./scripts/plugin-builder.mjs";

function copyDirectory(source: string, target: string) {
  if (!fs.existsSync(source)) return;
  fs.mkdirSync(target, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const from = path.join(source, entry.name);
    const to = path.join(target, entry.name);
    if (entry.isDirectory()) copyDirectory(from, to);
    else fs.copyFileSync(from, to);
  }
}

function omniToolsPlugin(options: {
  command: "build" | "serve";
  tools: ReturnType<typeof discoverTools>;
  outDir: string;
  input: Record<string, string>;
}): Plugin {
  const { command, tools, outDir, input } = options;
  return {
    name: "omnitools-discovery",
    resolveId(id) {
      if (id === "virtual:plugin-catalog" || id === "virtual:tools-manifest") {
        return `\0${id}`;
      }
    },
    load(id) {
      if (id === "\0virtual:plugin-catalog" || id === "\0virtual:tools-manifest") {
        return `export default ${JSON.stringify(tools.map(toCatalogPlugin))};`;
      }
    },
    transformIndexHtml: {
      order: "pre",
      handler(html, context) {
        if (command !== "serve") return html;
        return html
          .replace(/\s*<meta data-omnitools-csp[^>]*>/i, "")
          .replace(/\s*<meta http-equiv="Content-Security-Policy"[^>]*>/i, "");
      }
    },
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = new URL(req.url ?? "/", "http://localhost");
        const normalized = url.pathname.replace(/\/+$/, "") || "/";

        if (normalized === "/") {
          req.url = `/.omnitools/routes/home/index.html${url.search}`;
        } else if (normalized === "/zh") {
          req.url = `/.omnitools/routes/zh-home/index.html${url.search}`;
        } else {
          const toolMatch = normalized.match(/^(\/zh)?\/tools\/([a-z0-9-]+)$/);
          const pluginMatch = normalized.match(/^\/plugins\/([a-z0-9-]+)(?:\/index\.html)?$/);
          if (toolMatch && tools.some(({ manifest }) => manifest.pluginId === toolMatch[2])) {
            const prefix = toolMatch[1] ? "zh-tool" : "tool";
            req.url = `/.omnitools/routes/${prefix}/${toolMatch[2]}/index.html${url.search}`;
          } else if (
            pluginMatch &&
            tools.some(({ manifest }) => manifest.pluginId === pluginMatch[1])
          ) {
            req.url = `/.omnitools/plugin-entries/${pluginMatch[1]}/index.html${url.search}`;
          }
        }
        next();
      });
    },
    async closeBundle() {
      if (command !== "build") return;
      const absoluteOut = path.resolve(ROOT, outDir);
      const targets = htmlOutputTargets(tools);

      for (const [inputKey, inputPath] of Object.entries(input)) {
        const target = targets[inputKey];
        if (!target) continue;
        const source = path.join(absoluteOut, path.relative(ROOT, inputPath));
        if (!fs.existsSync(source)) continue;
        const destination = path.join(absoluteOut, target);
        fs.mkdirSync(path.dirname(destination), { recursive: true });
        fs.rmSync(destination, { force: true });
        fs.renameSync(source, destination);
      }
      fs.rmSync(path.join(absoluteOut, ".omnitools"), { recursive: true, force: true });

      copyDirectory(
        path.join(ROOT, "packages", "host-protocol", "dist"),
        path.join(absoluteOut, "protocol")
      );
      await buildPlugins(tools, outDir);
    }
  };
}

export default defineConfig(({ command }) => {
  const tools = ensureToolArtifacts();
  const outDir = process.env.OMNITOOLS_OUT_DIR || "dist";
  const input = generatedRouteEntries(tools);
  const plugin = omniToolsPlugin({
    command,
    tools,
    outDir,
    input
  });

  return {
    base: "/",
    plugins: [plugin, react()],
    define: {
      fetch: "undefined",
      XMLHttpRequest: "undefined",
      WebSocket: "undefined",
      EventSource: "undefined",
      localStorage: "undefined",
      sessionStorage: "undefined"
    },
    resolve: {
      alias: {
        tls: path.join(ROOT, "src", "shims", "tls.ts")
      }
    },
    server: {
      host: "0.0.0.0",
      port: 5173
    },
    build: {
      outDir,
      emptyOutDir: true,
      assetsInlineLimit: 0,
      modulePreload: { polyfill: false },
      rollupOptions: {
        input,
        output: {
          entryFileNames: "assets/[name]-[hash].js",
          chunkFileNames: "assets/[name]-[hash].js",
          assetFileNames: "assets/[name]-[hash][extname]"
        }
      }
    },
    test: {
      environment: "jsdom",
      pool: "threads",
      isolate: false,
      maxWorkers: 4,
      setupFiles: ["./src/test/setup.ts"],
      server: {
        deps: {
          inline: ["iarna-toml-esm"]
        }
      },
      include: [
        "src/**/*.test.ts",
        "packages/**/*.test.ts",
        "fixtures/**/*.test.ts"
      ],
      globals: true
    }
  };
});
