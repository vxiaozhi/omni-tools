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
      "en": "Symbol",
      "zh": "符号"
    },
    {
      "en": "Meaning",
      "zh": "含义"
    }
  ],
  "rows": [
    [
      "Washtub with 30",
      "Machine wash at or below 30°C"
    ],
    [
      "Crossed washtub",
      "Do not wash"
    ],
    [
      "Triangle",
      "Bleaching permitted"
    ],
    [
      "Crossed triangle",
      "Do not bleach"
    ],
    [
      "Square with circle",
      "Tumble dry"
    ],
    [
      "Square with line",
      "Dry flat or line dry"
    ],
    [
      "Iron with one dot",
      "Low heat iron"
    ],
    [
      "Circle with P",
      "Professional dry clean"
    ],
    [
      "Crossed circle",
      "Do not dry clean"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-laundry-care-guide.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
