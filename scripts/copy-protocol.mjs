import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const packageRoot = path.join(root, "packages", "host-protocol");
const target = path.join(packageRoot, "dist", "schemas");

fs.rmSync(target, { recursive: true, force: true });
fs.mkdirSync(target, { recursive: true });
fs.rmSync(path.join(packageRoot, "dist", "protocol.test.js"), { force: true });
fs.rmSync(path.join(packageRoot, "dist", "protocol.test.d.ts"), { force: true });
for (const file of fs.readdirSync(path.join(packageRoot, "schemas"))) {
  if (file.endsWith(".json")) {
    fs.copyFileSync(path.join(packageRoot, "schemas", file), path.join(target, file));
  }
}
