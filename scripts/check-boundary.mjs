import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./tools.mjs";

const forbidden = [
  { label: "backend domain", pattern: /dev\.omnitools\.top/i },
  { label: "private repository", pattern: /omni-tools-server/i },
  { label: "backend API path", pattern: /\/api\/v1\// },
  { label: "network fetch", pattern: /\bfetch\s*\(/ },
  { label: "XMLHttpRequest", pattern: /\bXMLHttpRequest\b/ },
  { label: "WebSocket", pattern: /\bWebSocket\b/ },
  { label: "EventSource", pattern: /\bEventSource\b/ },
  { label: "host persistent storage", pattern: /\b(?:localStorage|sessionStorage)\b/ },
  { label: "host cookie access", pattern: /document\.cookie/ }
];

const roots = [
  path.join(ROOT, "src"),
  path.join(ROOT, "packages", "host-protocol", "src"),
  path.join(ROOT, "public")
];
if (fs.existsSync(path.join(ROOT, "dist"))) roots.push(path.join(ROOT, "dist"));

function walk(target, files = []) {
  if (!fs.existsSync(target)) return files;
  const stat = fs.statSync(target);
  if (stat.isDirectory()) {
    for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
      if (entry.name === "node_modules" || entry.name === ".git") continue;
      walk(path.join(target, entry.name), files);
    }
  } else if (/\.(?:[cm]?[jt]sx?|html|json|css|xml|txt|map)$/.test(target)) {
    files.push(target);
  }
  return files;
}

const errors = [];
for (const file of roots.flatMap((root) => walk(root))) {
  if (file.includes(`${path.sep}test${path.sep}`) || file.endsWith(".test.ts")) continue;
  const content = fs.readFileSync(file, "utf8");
  for (const rule of forbidden) {
    if (rule.pattern.test(content)) {
      errors.push(`${path.relative(ROOT, file)}: ${rule.label}`);
    }
  }
}

if (errors.length) {
  console.error("Public frontend boundary violations:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log("Public source and artifacts contain no backend, account, or network client code");
