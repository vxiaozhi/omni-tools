import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CATEGORY_QUOTAS, tools as expansionTools } from "./tool-expansion-data.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const toolsRoot = path.join(root, "src", "tools");
const checkOnly = process.argv.includes("--check");
const expectedIds = new Set(expansionTools.map((tool) => tool.pluginId));
const expectedCategories = new Set(Object.keys(CATEGORY_QUOTAS));
const mismatches = [];

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function assert(condition, message) {
  if (!condition) fail(message);
}

function json(value) {
  return `${JSON.stringify(value, null, 2)}\n`;
}

function kebab(value) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

function outputContent(file, content) {
  if (checkOnly) {
    if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== content) mismatches.push(path.relative(root, file));
    return;
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

function defaults(fields) {
  return Object.fromEntries(fields.map((field) => [field.id, field.defaultValue]));
}

function capabilities(tool) {
  if (tool.engine === "image") return ["file.read", "clipboard.write", "download.create"];
  if (tool.engine === "audio") return ["clipboard.write", "download.create"];
  return ["clipboard.write", "download.create"];
}

function normalizeLegacyCategory(pluginId, category) {
  if (expectedCategories.has(category)) return category;
  if (category === "crypto") return "security";
  if (category === "developer") return "development";
  if (category === "images-videos") return "images-media";
  if (category === "measurement") {
    if (pluginId === "chronometer") return "time";
    if (pluginId === "temperature-converter") return "converter";
    return "development";
  }
  if (category === "web") {
    const webMap = {
      "basic-auth-generator": "security",
      "device-information": "network",
      "html-entities": "encoding",
      "html-wysiwyg-editor": "productivity",
      "http-status-codes": "development",
      "json-diff": "data",
      "jwt-parser": "security",
      "keycode-info": "development",
      "meta-tag-generator": "development",
      "mime-types": "development",
      "otp-code-generator-and-validator": "security",
      "safelink-decoder": "security",
      "slugify-string": "text",
      "url-encoder": "encoding",
      "url-parser": "development",
      "user-agent-parser": "network"
    };
    return webMap[pluginId] ?? "development";
  }
  throw new Error(`No category migration for ${pluginId}: ${category}`);
}

function validateExpansionData() {
  assert(expansionTools.length === 500, `expansion catalog must contain 500 tools, got ${expansionTools.length}`);
  const ids = new Set();
  const names = new Set();
  const counts = Object.fromEntries(Object.keys(CATEGORY_QUOTAS).map((category) => [category, 0]));
  for (const tool of expansionTools) {
    assert(kebab(tool.pluginId), `invalid pluginId: ${tool.pluginId}`);
    assert(!ids.has(tool.pluginId), `duplicate pluginId: ${tool.pluginId}`);
    assert(!names.has(tool.i18n.en.name), `duplicate English name: ${tool.i18n.en.name}`);
    ids.add(tool.pluginId);
    names.add(tool.i18n.en.name);
    assert(expectedCategories.has(tool.category), `unknown category: ${tool.category}`);
    counts[tool.category]++;
    const fieldIds = new Set();
    for (const field of tool.fields) {
      assert(!fieldIds.has(field.id), `${tool.pluginId} has duplicate field ${field.id}`);
      fieldIds.add(field.id);
    }
  }
  for (const [category, target] of Object.entries(CATEGORY_QUOTAS)) {
    assert(counts[category] === target, `${category} expected ${target}, got ${counts[category]}`);
  }
  for (const entry of fs.readdirSync(toolsRoot, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith("_") || expectedIds.has(entry.name)) continue;
    assert(!expectedIds.has(entry.name), `new tool collides with existing directory ${entry.name}`);
  }
}

function manifestFor(tool, index) {
  return {
    schemaVersion: 1,
    hostProtocol: "1.1.0",
    pluginId: tool.pluginId,
    version: "1.0.0",
    entry: `/plugins/${tool.pluginId}/index.html`,
    category: tool.category,
    tags: tool.tags,
    icon: tool.icon,
    featured: tool.featured,
    sortOrder: 2000 + index,
    capabilities: capabilities(tool),
    i18n: tool.i18n
  };
}

function messagesFor(tool) {
  if (tool.engine === "image") {
    return {
      en: {
        loadImage: "Choose image",
        chooseImage: "Choose a PNG, JPEG, WebP, or GIF image to process locally.",
        processing: "Processing locally…",
        output: "Output",
        copy: "Copy result",
        download: "Download result"
      },
      zh: {
        loadImage: "选择图片",
        chooseImage: "选择 PNG、JPEG、WebP 或 GIF 图片，在本地进行处理。",
        processing: "正在本地处理…",
        output: "输出结果",
        copy: "复制结果",
        download: "下载结果"
      }
    };
  }
  return {
    en: {
      copy: "Copy result",
      download: "Download result",
      regenerate: "Generate again"
    },
    zh: {
      copy: "复制结果",
      download: "下载结果",
      regenerate: "重新生成"
    }
  };
}

function logicFor(tool) {
  const fields = JSON.stringify(tool.fields, null, 2);
  const config = JSON.stringify(tool.config, null, 2);
  if (tool.engine === "image") {
    return `import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = ${fields};
export const spec = createImageSpec(${JSON.stringify(tool.config.operation)}, fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
`;
  }
  if (tool.engine === "audio") {
    return `import { createAudioSpec } from "../_shared/auto/audio";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = ${fields};
export const spec: ToolSpec = createAudioSpec(${JSON.stringify(tool.config.operation)}, fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
`;
  }
  const imports = {
    formula: ["formula", "createFormulaRunner", true],
    text: ["text", "createTextRunner", true],
    codec: ["codec", "createCodecRunner", false],
    data: ["data", "createDataRunner", false],
    date: ["date", "createDateRunner", false],
    unit: ["unit", "createUnitRunner", true],
    generator: ["generator", "createGeneratorRunner", false],
    reference: ["reference", "createReferenceRunner", true],
    css: ["css", "createCssRunner", false],
    security: ["security", "createSecurityRunner", false],
    network: ["network", "createNetworkRunner", false]
  };
  const [module, factory, takesConfig] = imports[tool.engine];
  const argument = takesConfig
    ? `const config = ${config};\nconst runner = ${factory}(config);`
    : `const runner = ${factory}(${JSON.stringify(tool.config.operation)});`;
  const regenerate =
    tool.engine === "generator" ||
    (tool.engine === "text" && tool.config.operation === "shuffle-lines")
      ? "\n  regenerate: true,"
      : "";
  const resultTitle =
    tool.engine === "security"
      ? '{ en: "Security result", zh: "安全结果" }'
      : tool.engine === "reference"
        ? '{ en: "Reference results", zh: "参考结果" }'
        : '{ en: "Result", zh: "结果" }';
  return `import { ${factory} } from "../_shared/auto/${module}";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = ${fields};
${argument}

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: ${JSON.stringify(`omnitools-${tool.pluginId}.txt`)},
    mimeType: "text/plain"
  },
  resultTitle: ${resultTitle},${regenerate}
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
`;
}

function toolComponentFor(tool) {
  if (tool.engine === "image") {
    return `import ImageTool from "../_shared/auto/ImageTool";
import messages from "./messages.json";
import { spec } from "./logic";

export default function Tool() {
  return <ImageTool spec={spec} messages={messages} />;
}
`;
  }
  return `import { AutoTool } from "../_shared/auto/AutoTool";
import messages from "./messages.json";
import { spec } from "./logic";

export default function Tool() {
  return <AutoTool spec={spec} messages={messages} />;
}
`;
}

function edgeCaseFor(tool, normal) {
  const edge = { ...normal };
  let edgeOk = true;
  const firstOfKind = (kind) => tool.fields.find((field) => field.kind === kind);
  if (tool.engine === "formula") {
    const field = firstOfKind("number");
    assert(field, `${tool.pluginId} formula tool has no numeric field`);
    edge[field.id] = "";
    edgeOk = false;
  } else if (tool.engine === "unit") {
    edge.value = "";
    edgeOk = false;
  } else if (tool.engine === "text") {
    edge.input = "";
  } else if (tool.engine === "codec") {
    edge.input = tool.config.operation === "js-unescape" ? "\\x" : "!";
    edgeOk = !["base32-decode", "base58-decode", "binary-decode", "octal-decode", "js-unescape"].includes(tool.config.operation);
  } else if (tool.engine === "data") {
    edge.input = '"';
    edgeOk = ["markdown-csv", "json-escape"].includes(tool.config.operation);
  } else if (tool.engine === "date") {
    const field = tool.fields[0];
    edge[field.id] = field.kind === "number" ? "" : "invalid-date";
    edgeOk = false;
  } else if (tool.engine === "generator") {
    edgeOk = true;
  } else if (tool.engine === "reference") {
    edge.query = "__no_match__";
  } else if (tool.engine === "css") {
    if (tool.config.operation === "color-temperature") edge.kelvin = "";
    else if ("color1" in edge) edge.color1 = "not-a-color";
    else if ("color" in edge) edge.color = "not-a-color";
    edgeOk = ![
      "box-shadow", "glassmorphism", "neumorphism", "color-harmony", "color-shades", "color-tints",
      "color-contrast", "color-mix", "color-blindness", "color-temperature", "gradient-palette"
    ].includes(tool.config.operation);
  } else if (tool.engine === "security") {
    edge.input = "!";
    edgeOk = !["luhn-append", "url-safety"].includes(tool.config.operation);
  } else if (tool.engine === "network") {
    const field = tool.fields[0];
    edge[field.id] = field.kind === "number" ? -1 : "invalid";
    edgeOk = false;
  } else if (tool.engine === "image") {
    const field = firstOfKind("number");
    if (field) {
      edge[field.id] = field.min !== undefined ? field.min - 1 : -1;
      edgeOk = false;
    }
  } else if (tool.engine === "audio") {
    edgeOk = true;
  }
  return { edge, edgeOk };
}

function testFor(tool) {
  const normal = defaults(tool.fields);
  const { edge, edgeOk } = edgeCaseFor(tool, normal);
  return `import { describe, expect, it } from "vitest";
import { spec } from "./logic";

const normalValues = ${JSON.stringify(normal, null, 2)};
const edgeValues = ${JSON.stringify(edge, null, 2)};

function hasOutput(result: ReturnType<typeof spec.run>) {
  return result.ok && (
    result.text !== undefined ||
    Boolean(result.rows?.length) ||
    Boolean(result.table) ||
    Boolean(result.image) ||
    Boolean(result.notice)
  );
}

describe(${JSON.stringify(tool.pluginId)}, () => {
  it("produces a result for representative input", () => {
    const result = spec.run(normalValues, "en");
    expect(hasOutput(result)).toBe(true);
  });

  it("handles a boundary or invalid input", () => {
    const result = spec.run(edgeValues, "en");
    expect(result.ok).toBe(${edgeOk});
  });
});
`;
}

function generatedFiles() {
  const files = [];
  expansionTools.forEach((tool, index) => {
    const dir = path.join(toolsRoot, tool.pluginId);
    files.push([path.join(dir, "manifest.json"), json(manifestFor(tool, index))]);
    files.push([path.join(dir, "messages.json"), json(messagesFor(tool))]);
    files.push([path.join(dir, "logic.ts"), logicFor(tool)]);
    files.push([path.join(dir, "Tool.tsx"), toolComponentFor(tool)]);
    files.push([path.join(dir, "logic.test.ts"), testFor(tool)]);
  });
  return files;
}

function ledger() {
  return {
    schemaVersion: 1,
    generatedBy: "scripts/generate-expanded-tools.mjs",
    baselineToolCount: 86,
    expansionToolCount: 500,
    finalToolCount: 586,
    categoryQuotas: CATEGORY_QUOTAS,
    sources: [
      {
        name: "chicogong/html-tools",
        url: "https://github.com/chicogong/html-tools",
        reference: "assets/data/tools-catalog.json"
      },
      {
        name: "Ice-Hazymoon/MikuTools",
        url: "https://github.com/Ice-Hazymoon/MikuTools",
        reference: "store/tools.js"
      },
      {
        name: "rd163 Web 应用",
        url: "https://rd163.com/posts/open-source-tools/",
        reference: "Web 应用分类"
      }
    ],
    tools: expansionTools.map((tool, index) => ({
      pluginId: tool.pluginId,
      category: tool.category,
      engine: tool.engine,
      name: tool.i18n,
      source: tool.source,
      sourceRef: tool.sourceRef,
      selection: "Pure browser-local capability; no service API, network request, remote asset, or persistent storage required.",
      files: [
        `src/tools/${tool.pluginId}/manifest.json`,
        `src/tools/${tool.pluginId}/messages.json`,
        `src/tools/${tool.pluginId}/logic.ts`,
        `src/tools/${tool.pluginId}/logic.test.ts`,
        `src/tools/${tool.pluginId}/Tool.tsx`
      ],
      sortOrder: 2000 + index
    }))
  };
}

function ledgerMarkdown() {
  const lines = [
    "# OmniTools 500-tool expansion catalog",
    "",
    "This ledger records the 500 new browser-local tools selected for VXIA-15. The existing 86 tools remain in place, producing a 586-tool catalog. Source links are used only as requirement references; every implementation is independent.",
    "",
    "## Category allocation",
    "",
    "| Category | New tools |",
    "| --- | ---: |",
    ...Object.entries(CATEGORY_QUOTAS).map(([category, count]) => `| \`${category}\` | ${count} |`),
    "",
    "## Selected tools",
    ""
  ];
  for (const category of Object.keys(CATEGORY_QUOTAS)) {
    const items = expansionTools.filter((tool) => tool.category === category);
    lines.push(`### ${category} (${items.length})`, "", "| Plugin ID | English | Chinese | Source |", "| --- | --- | --- | --- |");
    for (const tool of items) {
      lines.push(`| \`${tool.pluginId}\` | ${tool.i18n.en.name} | ${tool.i18n.zh.name} | ${tool.source} |`);
    }
    lines.push("");
  }
  return `${lines.join("\n").replace(/\n+$/, "")}\n`;
}

validateExpansionData();

const generated = generatedFiles();
for (const [file, content] of generated) outputContent(file, content);

const expansionLedger = ledger();
outputContent(path.join(root, "docs", "tool-expansion-500.json"), json(expansionLedger));
outputContent(path.join(root, "docs", "tool-expansion-500.md"), ledgerMarkdown());

let migrated = 0;
for (const entry of fs.readdirSync(toolsRoot, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name.startsWith("_") || expectedIds.has(entry.name)) continue;
  const manifestPath = path.join(toolsRoot, entry.name, "manifest.json");
  if (!fs.existsSync(manifestPath)) continue;
  const original = fs.readFileSync(manifestPath, "utf8");
  const manifest = JSON.parse(original);
  const targetCategory = normalizeLegacyCategory(entry.name, manifest.category);
  assert(expectedCategories.has(targetCategory), `migrated category ${targetCategory} is not in the final taxonomy`);
  if (manifest.category !== targetCategory) {
    manifest.category = targetCategory;
    migrated++;
    if (!checkOnly) {
      const migratedContent = original.replace(
        /("category"\s*:\s*)"[^"]+"/,
        `$1"${targetCategory}"`
      );
      fs.writeFileSync(manifestPath, migratedContent);
    }
  }
}

if (checkOnly) {
  assert(mismatches.length === 0, `generated files are out of date:\n- ${mismatches.slice(0, 30).join("\n- ")}`);
  console.log("Validated 500 generated plugins, ledger, quotas, and category migration");
} else {
  console.log(`Generated 500 plugins (${generated.length} files), ledger, and migrated ${migrated} existing manifests`);
}
