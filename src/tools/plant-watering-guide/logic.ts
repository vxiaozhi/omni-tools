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
      "en": "Plant type",
      "zh": "植物类型"
    },
    {
      "en": "Typical interval",
      "zh": "常见间隔"
    },
    {
      "en": "Check",
      "zh": "检查方法"
    }
  ],
  "rows": [
    [
      "Succulents",
      "10-21 days",
      "Soak when soil is completely dry"
    ],
    [
      "Cacti",
      "14-28 days",
      "Dry soil and bright light"
    ],
    [
      "Snake plant",
      "14-21 days",
      "Dry top half of soil"
    ],
    [
      "Pothos",
      "7-10 days",
      "Top 2-3 cm is dry"
    ],
    [
      "Peace lily",
      "5-8 days",
      "Drooping before dry extremes"
    ],
    [
      "Herbs",
      "2-4 days",
      "Keep soil lightly moist"
    ],
    [
      "Ferns",
      "2-4 days",
      "Moist but not soggy"
    ],
    [
      "Fiddle-leaf fig",
      "7-10 days",
      "Water when top 3-5 cm is dry"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-plant-watering-guide.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
