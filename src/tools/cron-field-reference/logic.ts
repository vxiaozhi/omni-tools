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
      "en": "Field",
      "zh": "字段"
    },
    {
      "en": "Values",
      "zh": "取值"
    },
    {
      "en": "Example",
      "zh": "示例"
    }
  ],
  "rows": [
    [
      "Minute",
      "0-59",
      "*/5"
    ],
    [
      "Hour",
      "0-23",
      "9-17"
    ],
    [
      "Day of month",
      "1-31",
      "1,15"
    ],
    [
      "Month",
      "1-12",
      "1-6"
    ],
    [
      "Day of week",
      "0-7",
      "1-5"
    ],
    [
      "Workday morning",
      "0-59 0-23 1-31 1-12 1-5",
      "0 9 * * 1-5"
    ],
    [
      "Every fifteen minutes",
      "*/15 * * * *",
      "*/15 * * * *"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-cron-field-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
