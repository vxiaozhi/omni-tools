import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { discoverTools, ensureToolArtifacts, generatedToolEntries, ROOT } from "./scripts/tools.mjs";

function omniToolsPlugin(singleTool?: string): Plugin {
  const tools = ensureToolArtifacts();
  return {
    name: "omnitools-discovery",
    resolveId(id) {
      if (id === "virtual:tools-manifest") return "\0virtual:tools-manifest";
    },
    load(id) {
      if (id === "\0virtual:tools-manifest") {
        const manifest = tools.map((meta) => ({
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
        }));
        return `export default ${JSON.stringify(manifest)};`;
      }
    },
    closeBundle() {
      const outDir = path.join(ROOT, singleTool ? `dist-single/${singleTool}` : "dist");
      const generatedRoot = path.join(outDir, ".omnitools", "entries");
      if (!fs.existsSync(generatedRoot)) return;
      for (const tool of tools) {
        const source = path.join(generatedRoot, tool.slug, "index.html");
        if (!fs.existsSync(source)) continue;
        const target = singleTool
          ? path.join(outDir, "index.html")
          : path.join(outDir, "tools", tool.slug, "index.html");
        fs.mkdirSync(path.dirname(target), { recursive: true });
        let html = fs.readFileSync(source, "utf8");
        if (singleTool) html = html.replaceAll("../../../assets/", "./assets/");
        fs.writeFileSync(target, html);
      }
      fs.rmSync(path.join(outDir, ".omnitools"), { recursive: true, force: true });
    },
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = new URL(req.url ?? "/", "http://localhost");
        const toolMatch = url.pathname.match(/^\/tools\/([a-z0-9-]+)\/?$/);
        if (toolMatch && tools.some((tool) => tool.slug === toolMatch[1])) {
          req.url = `/.omnitools/entries/${toolMatch[1]}/index.html${url.search}`;
        } else if (/^\/u\/tools\/[0-9a-f-]+$/i.test(url.pathname)) {
          req.url = `/u/tools/index.html${url.search}`;
        } else if (/^\/admin\/?$/.test(url.pathname)) {
          req.url = `/admin/index.html${url.search}`;
        }
        next();
      });
    }
  };
}

export default defineConfig(() => {
  const singleTool = process.env.OMNITOOLS_SINGLE_TOOL;
  const tools = discoverTools();
  const generated = generatedToolEntries(tools);
  const input: Record<string, string> = singleTool
    ? { tool: generated[`tool-${singleTool}`] }
    : {
        home: path.join(ROOT, "index.html"),
        userTools: path.join(ROOT, "u", "tools", "index.html"),
        admin: path.join(ROOT, "admin", "index.html"),
        ...generated
      };

  return {
    base: singleTool ? "./" : "/",
    plugins: [omniToolsPlugin(singleTool), react()],
    server: {
      host: "0.0.0.0",
      port: 5173,
      proxy: {
        "/api": {
          target: process.env.VITE_API_PROXY_TARGET || "http://127.0.0.1:8080",
          changeOrigin: true
        }
      }
    },
    build: {
      outDir: singleTool ? `dist-single/${singleTool}` : "dist",
      emptyOutDir: true,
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
      setupFiles: ["./src/test/setup.ts"],
      globals: true
    }
  };
});
