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
      "en": "Pattern",
      "zh": "模式"
    },
    {
      "en": "Meaning",
      "zh": "含义"
    }
  ],
  "rows": [
    [
      "node_modules/",
      "Ignore a directory anywhere"
    ],
    [
      "/dist",
      "Ignore dist only at repository root"
    ],
    [
      "*.log",
      "Ignore matching files"
    ],
    [
      "!important.log",
      "Re-include a file"
    ],
    [
      "build/**",
      "Ignore everything below build"
    ],
    [
      "**/tmp",
      "Ignore tmp directories at any depth"
    ],
    [
      "docs/*.pdf",
      "Ignore PDFs directly below docs"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-gitignore-pattern-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
