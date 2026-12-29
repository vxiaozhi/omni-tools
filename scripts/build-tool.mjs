import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { discoverTools } from "./tools.mjs";

const slug = process.argv[2];
const tools = discoverTools();
if (!slug || !tools.some((tool) => tool.slug === slug)) {
  console.error(`Usage: npm run build:tool -- <slug>\nAvailable: ${tools.map((tool) => tool.slug).join(", ")}`);
  process.exit(1);
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const viteBin = path.join(root, "node_modules", "vite", "bin", "vite.js");
const result = spawnSync(process.execPath, [viteBin, "build"], {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, OMNITOOLS_SINGLE_TOOL: slug }
});
process.exit(result.status ?? 1);
