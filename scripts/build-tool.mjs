import path from "node:path";
import { discoverTools, ensureToolArtifacts, ROOT } from "./tools.mjs";
import { buildPlugins } from "./plugin-builder.mjs";

const pluginId = process.argv[2];
const tools = ensureToolArtifacts();
const selected = tools.find((tool) => tool.manifest.pluginId === pluginId);
if (!pluginId || !selected) {
  console.error(
    `Usage: npm run build:tool -- <pluginId>\nAvailable: ${tools
      .map((tool) => tool.manifest.pluginId)
      .join(", ")}`
  );
  process.exit(1);
}

const outDir = path.join("dist-single", pluginId);
await buildPlugins([selected], outDir);
console.log(
  `Built ${pluginId} incrementally at ${path.relative(ROOT, path.join(ROOT, outDir, "plugins", pluginId, "index.html"))}`
);
