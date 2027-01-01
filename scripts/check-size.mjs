import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./tools.mjs";

const pluginsDir = path.join(ROOT, "dist", "plugins");
if (!fs.existsSync(pluginsDir)) {
  throw new Error("dist/plugins is missing; run npm run build first");
}

const maxBytes = Number(
  process.env.OMNITOOLS_MAX_PLUGIN_BYTES ?? String(5 * 1024 * 1024)
);
if (!Number.isFinite(maxBytes) || maxBytes <= 0) {
  throw new Error("OMNITOOLS_MAX_PLUGIN_BYTES must be a positive number");
}

let largest = { pluginId: "", bytes: 0 };
let count = 0;
for (const entry of fs.readdirSync(pluginsDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const file = path.join(pluginsDir, entry.name, "index.html");
  if (!fs.existsSync(file)) {
    throw new Error(`Plugin ${entry.name} is missing built index.html`);
  }
  const bytes = fs.statSync(file).size;
  count++;
  if (bytes > largest.bytes) largest = { pluginId: entry.name, bytes };
  if (bytes > maxBytes) {
    throw new Error(
      `Plugin ${entry.name} is ${bytes} bytes, exceeding the ${maxBytes}-byte budget`
    );
  }
}

if (count === 0) throw new Error("dist/plugins contains no plugin documents");
console.log(
  `Checked ${count} plugin bundles; largest is ${largest.pluginId} (${largest.bytes} bytes, budget ${maxBytes} bytes)`
);
