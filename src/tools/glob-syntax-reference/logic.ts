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
      "*",
      "Any characters except a path separator or /"
    ],
    [
      "**",
      "Zero or more directories"
    ],
    [
      "?",
      "Any single character"
    ],
    [
      "[abc]",
      "One character from the set"
    ],
    [
      "[!abc]",
      "One character not in the set"
    ],
    [
      "{a,b}",
      "One of the listed strings"
    ],
    [
      "src/**/*.ts",
      "Every TypeScript file below src"
    ],
    [
      "**/*.test.*",
      "Every test file in every directory"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-glob-syntax-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
