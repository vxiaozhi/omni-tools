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
      "en": "Missing spice",
      "zh": "缺少香料"
    },
    {
      "en": "Substitute",
      "zh": "替代方案"
    },
    {
      "en": "Ratio",
      "zh": "比例"
    }
  ],
  "rows": [
    [
      "Cumin",
      "Ground coriander plus chili",
      "1:1 with a pinch of chili"
    ],
    [
      "Cinnamon",
      "Nutmeg or allspice",
      "Use half as much"
    ],
    [
      "Oregano",
      "Thyme or marjoram",
      "1:1"
    ],
    [
      "Paprika",
      "Sweet pepper plus cayenne",
      "4:1 for mild heat"
    ],
    [
      "Fresh ginger",
      "Ground ginger",
      "1/4 teaspoon per tablespoon fresh"
    ],
    [
      "Vanilla extract",
      "Vanilla paste",
      "1:1"
    ],
    [
      "Soy sauce",
      "Tamari",
      "1:1"
    ],
    [
      "Buttermilk",
      "Milk plus lemon juice",
      "1 tablespoon lemon per cup milk"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-spice-substitution-guide.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
