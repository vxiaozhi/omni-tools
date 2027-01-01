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
      "en": "Keyword",
      "zh": "关键字"
    },
    {
      "en": "Purpose",
      "zh": "用途"
    }
  ],
  "rows": [
    [
      "const",
      "Block-scoped binding without reassignment"
    ],
    [
      "let",
      "Block-scoped mutable binding"
    ],
    [
      "function",
      "Declare a function"
    ],
    [
      "async / await",
      "Work with promises"
    ],
    [
      "class",
      "Declare a class"
    ],
    [
      "import / export",
      "Use ES modules"
    ],
    [
      "try / catch",
      "Handle exceptions"
    ],
    [
      "typeof",
      "Inspect primitive type"
    ],
    [
      "instanceof",
      "Test prototype chain"
    ],
    [
      "yield",
      "Pause a generator"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-javascript-keyword-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
