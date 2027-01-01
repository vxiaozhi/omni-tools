import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { HOST_PROTOCOL_VERSION } from "./tools.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const packageJson = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const dist = path.join(root, "dist");
const releaseDir = path.join(root, "release");
const version = packageJson.version;
const artifactBase = `omnitools-frontend-${version}`;
const tarball = path.join(releaseDir, `${artifactBase}.tar.gz`);
const manifestFile = path.join(releaseDir, `${artifactBase}.manifest.json`);
const shaFile = path.join(releaseDir, `${artifactBase}.sha256`);
const sbomFile = path.join(releaseDir, `${artifactBase}.sbom.cdx.json`);
const provenanceFile = path.join(releaseDir, `${artifactBase}.provenance.json`);

if (!fs.existsSync(dist)) {
  throw new Error("dist/ is missing; run npm run build before release");
}
fs.mkdirSync(releaseDir, { recursive: true });
for (const file of [tarball, manifestFile, shaFile, sbomFile, provenanceFile]) {
  fs.rmSync(file, { force: true });
}

function sha256File(file) {
  return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}

function walk(target, base = dist, files = []) {
  for (const entry of fs.readdirSync(target, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const absolute = path.join(target, entry.name);
    if (entry.isDirectory()) walk(absolute, base, files);
    else {
      files.push({
        path: path.relative(base, absolute).replaceAll(path.sep, "/"),
        bytes: fs.statSync(absolute).size,
        sha256: sha256File(absolute)
      });
    }
  }
  return files;
}

const epoch = process.env.SOURCE_DATE_EPOCH ?? "0";
const tar = spawnSync(
  "tar",
  [
    "--sort=name",
    `--mtime=@${epoch}`,
    "--owner=0",
    "--group=0",
    "--numeric-owner",
    "-czf",
    tarball,
    "-C",
    dist,
    "."
  ],
  { stdio: "inherit" }
);
if (tar.status !== 0) process.exit(tar.status ?? 1);

const files = walk(dist);
const manifest = {
  schemaVersion: 1,
  name: "omnitools-frontend",
  version,
  hostProtocol: HOST_PROTOCOL_VERSION,
  artifact: path.basename(tarball),
  artifactSha256: sha256File(tarball),
  files
};
fs.writeFileSync(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`);
fs.writeFileSync(shaFile, `${manifest.artifactSha256}  ${path.basename(tarball)}\n`);

const lock = JSON.parse(fs.readFileSync(path.join(root, "package-lock.json"), "utf8"));
const components = Object.entries(lock.packages ?? {})
  .filter(([name]) => name.startsWith("node_modules/"))
  .map(([name, data]) => {
    const packageName = name.replace(/^node_modules\//, "");
    return {
      type: "library",
      name: packageName,
      version: data.version ?? "unknown",
      purl: `pkg:npm/${encodeURIComponent(packageName)}@${encodeURIComponent(data.version ?? "unknown")}`
    };
  });
const sbom = {
  bomFormat: "CycloneDX",
  specVersion: "1.5",
  version: 1,
  metadata: {
    component: {
      type: "application",
      name: "omnitools-frontend",
      version
    },
    tools: [{ vendor: "OmniTools", name: "scripts/release.mjs", version: "1.0.0" }]
  },
  components
};
fs.writeFileSync(sbomFile, `${JSON.stringify(sbom, null, 2)}\n`);

const commit =
  process.env.GITHUB_SHA ||
  spawnSync("git", ["rev-parse", "HEAD"], { cwd: root, encoding: "utf8" }).stdout.trim();
const provenance = {
  schemaVersion: 1,
  subject: [{ name: path.basename(tarball), digest: { sha256: manifest.artifactSha256 } }],
  buildDefinition: {
    buildType: "https://omnitools.dev/build/frontend-release/v1",
    externalParameters: {
      version,
      hostProtocol: HOST_PROTOCOL_VERSION,
      command: "npm run build"
    },
    internalParameters: {
      node: process.version
    }
  },
  runDetails: {
    builder: { id: "https://github.com/vxiaozhi/omni-tools/actions" },
    metadata: {
      invocationId: commit,
      sourceCommit: commit,
      buildTime: new Date(Number(epoch) * 1000).toISOString()
    }
  }
};
fs.writeFileSync(provenanceFile, `${JSON.stringify(provenance, null, 2)}\n`);

console.log(`Released ${path.basename(tarball)} (${manifest.artifactSha256})`);
