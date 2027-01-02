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
      "en": "Size",
      "zh": "尺码"
    },
    {
      "en": "EU",
      "zh": "EU"
    },
    {
      "en": "US",
      "zh": "US"
    },
    {
      "en": "Chest / waist note",
      "zh": "胸围/腰围提示"
    }
  ],
  "rows": [
    [
      "XS",
      "44-46",
      "32-34",
      "Approx. 82-86 cm chest"
    ],
    [
      "S",
      "46-48",
      "34-36",
      "Approx. 86-92 cm chest"
    ],
    [
      "M",
      "48-50",
      "36-38",
      "Approx. 92-98 cm chest"
    ],
    [
      "L",
      "50-52",
      "38-40",
      "Approx. 98-104 cm chest"
    ],
    [
      "XL",
      "52-54",
      "40-42",
      "Approx. 104-110 cm chest"
    ],
    [
      "XXL",
      "54-56",
      "42-44",
      "Approx. 110-116 cm chest"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-clothing-size-guide.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
