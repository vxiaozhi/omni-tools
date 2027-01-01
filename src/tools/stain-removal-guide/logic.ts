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
      "en": "Stain",
      "zh": "污渍"
    },
    {
      "en": "First response",
      "zh": "初步处理"
    },
    {
      "en": "Avoid",
      "zh": "避免"
    }
  ],
  "rows": [
    [
      "Coffee",
      "Blot, rinse with cool water, apply mild detergent",
      "Do not rub"
    ],
    [
      "Oil",
      "Blot, apply dish soap, wash in warmest safe water",
      "Do not use hot water first"
    ],
    [
      "Ink",
      "Blot, test alcohol on a hidden area, rinse",
      "Do not spread ink"
    ],
    [
      "Blood",
      "Rinse with cold water and enzyme detergent",
      "Do not use hot water"
    ],
    [
      "Red wine",
      "Blot, rinse, apply oxygen bleach where safe",
      "Do not rub"
    ],
    [
      "Grass",
      "Apply alcohol or enzyme detergent, then rinse",
      "Do not bleach colored fabric"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-stain-removal-guide.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
