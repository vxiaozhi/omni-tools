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
      "en": "EU",
      "zh": "EU"
    },
    {
      "en": "US men",
      "zh": "US 男"
    },
    {
      "en": "US women",
      "zh": "US 女"
    },
    {
      "en": "Foot length (cm)",
      "zh": "脚长（cm）"
    }
  ],
  "rows": [
    [
      "36",
      "4.5",
      "6",
      "22.5"
    ],
    [
      "37",
      "5",
      "6.5",
      "23"
    ],
    [
      "38",
      "5.5",
      "7",
      "24"
    ],
    [
      "39",
      "6.5",
      "8",
      "24.5"
    ],
    [
      "40",
      "7",
      "8.5",
      "25"
    ],
    [
      "41",
      "8",
      "9.5",
      "26"
    ],
    [
      "42",
      "8.5",
      "10",
      "26.5"
    ],
    [
      "43",
      "9.5",
      "11",
      "27.5"
    ],
    [
      "44",
      "10",
      "12",
      "28"
    ],
    [
      "45",
      "11",
      "12.5",
      "29"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-shoe-size-guide.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
