import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const license = fs.readFileSync(path.join(root, "LICENSE"), "utf8");
if (!license.includes("GNU GENERAL PUBLIC LICENSE") || !license.includes("Version 3")) {
  throw new Error("LICENSE must contain GPL-3.0");
}

const base = process.env.BASE_SHA || "HEAD~1";
const result = spawnSync(
  "git",
  ["log", "--format=%H%x00%B%x00", `${base}..HEAD`],
  { cwd: root, encoding: "utf8" }
);
if (result.status !== 0) {
  throw new Error(`Unable to inspect commit range ${base}..HEAD: ${result.stderr}`);
}
const commits = result.stdout
  .split("\0")
  .map((item) => item.trim())
  .filter(Boolean);
const bad = [];
for (let index = 0; index + 1 < commits.length; index += 2) {
  const hash = commits[index];
  const message = commits[index + 1];
  if (!/^Signed-off-by:\s+.+\s+<[^>]+>$/m.test(message)) bad.push(hash);
}
if (bad.length) {
  throw new Error(
    `Commits missing DCO Signed-off-by trailer: ${bad.join(", ")}\nUse git commit -s.`
  );
}
console.log("DCO sign-off and GPL-3.0-or-later notice verified");
