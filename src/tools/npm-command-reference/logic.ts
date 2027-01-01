import { createReferenceRunner } from "../_shared/auto/reference";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "query",
    "kind": "text",
    "label": {
      "en": "Search",
      "zh": "搜索"
    },
    "defaultValue": "",
    "placeholder": {
      "en": "Filter the reference table…",
      "zh": "筛选参考表…"
    }
  }
];
const config = {
  "headers": [
    {
      "en": "Command",
      "zh": "命令"
    },
    {
      "en": "Purpose",
      "zh": "用途"
    }
  ],
  "rows": [
    [
      "npm ci",
      "Install exactly from the lockfile"
    ],
    [
      "npm install pkg",
      "Add a dependency"
    ],
    [
      "npm run script",
      "Run a package script"
    ],
    [
      "npm test",
      "Run the test script"
    ],
    [
      "npm outdated",
      "Show outdated packages"
    ],
    [
      "npm audit",
      "Inspect dependency advisories"
    ],
    [
      "npm pack",
      "Create a package tarball"
    ],
    [
      "npm publish",
      "Publish a package"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-npm-command-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
