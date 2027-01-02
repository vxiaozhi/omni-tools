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
      "en": "Type",
      "zh": "类型"
    },
    {
      "en": "Use",
      "zh": "用途"
    }
  ],
  "rows": [
    [
      "feat",
      "A new feature"
    ],
    [
      "fix",
      "A bug fix"
    ],
    [
      "docs",
      "Documentation only"
    ],
    [
      "refactor",
      "Code change without feature or fix"
    ],
    [
      "test",
      "Tests"
    ],
    [
      "build",
      "Build system or dependencies"
    ],
    [
      "ci",
      "Continuous integration"
    ],
    [
      "chore",
      "Maintenance"
    ],
    [
      "perf",
      "Performance improvement"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-conventional-commit-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
