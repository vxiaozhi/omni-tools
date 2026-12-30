import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { ROOT } from "./tools.mjs";

const outDir = "dist-fixture";
const viteBin = path.join(ROOT, "node_modules", "vite", "bin", "vite.js");
const result = spawnSync(process.execPath, [viteBin, "build"], {
  cwd: ROOT,
  stdio: "inherit",
  env: {
    ...process.env,
    OMNITOOLS_EXTRA_TOOL_ROOTS: path.join(ROOT, "fixtures", "tools"),
    OMNITOOLS_OUT_DIR: outDir
  }
});
if (result.status !== 0) process.exit(result.status ?? 1);

const required = [
  "plugins/fixture-text-case/index.html",
  "tools/fixture-text-case/index.html",
  "zh/tools/fixture-text-case/index.html",
  "tools.json"
];
for (const relative of required) {
  const target = path.join(ROOT, outDir, relative);
  if (!fs.existsSync(target)) {
    throw new Error(`Fixture extension build did not produce ${relative}`);
  }
}
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, outDir, "tools.json"), "utf8"));
if (!catalog.plugins.some((plugin) => plugin.pluginId === "fixture-text-case")) {
  throw new Error("Fixture plugin is missing from generated tools.json");
}
console.log("Fixture plugin built and routed without host source changes");
