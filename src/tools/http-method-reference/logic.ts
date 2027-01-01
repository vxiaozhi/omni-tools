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
      "en": "Method",
      "zh": "方法"
    },
    {
      "en": "Safe",
      "zh": "安全"
    },
    {
      "en": "Idempotent",
      "zh": "幂等"
    },
    {
      "en": "Use",
      "zh": "用途"
    }
  ],
  "rows": [
    [
      "GET",
      "Yes",
      "Yes",
      "Retrieve a representation"
    ],
    [
      "HEAD",
      "Yes",
      "Yes",
      "Retrieve headers only"
    ],
    [
      "OPTIONS",
      "Yes",
      "Yes",
      "Discover communication options"
    ],
    [
      "POST",
      "No",
      "No",
      "Create or process data"
    ],
    [
      "PUT",
      "No",
      "Yes",
      "Replace a resource"
    ],
    [
      "PATCH",
      "No",
      "No",
      "Partially modify a resource"
    ],
    [
      "DELETE",
      "No",
      "Yes",
      "Remove a resource"
    ],
    [
      "TRACE",
      "Yes",
      "Yes",
      "Echo the request (diagnostic)"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-http-method-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
