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
      "en": "Function",
      "zh": "函数"
    },
    {
      "en": "Purpose",
      "zh": "用途"
    }
  ],
  "rows": [
    [
      "len(seq)",
      "Number of items"
    ],
    [
      "range(start, stop, step)",
      "Integer sequence"
    ],
    [
      "enumerate(seq)",
      "Index and value pairs"
    ],
    [
      "zip(a, b)",
      "Iterate over parallel items"
    ],
    [
      "map(func, seq)",
      "Transform items"
    ],
    [
      "filter(func, seq)",
      "Keep matching items"
    ],
    [
      "sorted(seq)",
      "New sorted list"
    ],
    [
      "any(seq)",
      "True if any item is truthy"
    ],
    [
      "all(seq)",
      "True if all items are truthy"
    ],
    [
      "getattr(obj, name)",
      "Read an attribute dynamically"
    ],
    [
      "isinstance(obj, cls)",
      "Check an instance type"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-python-builtins-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
