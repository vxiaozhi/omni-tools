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
      "en": "Prefix",
      "zh": "词头"
    },
    {
      "en": "Symbol",
      "zh": "符号"
    },
    {
      "en": "Multiplier",
      "zh": "倍率"
    }
  ],
  "rows": [
    [
      "tera",
      "T",
      "10¹²"
    ],
    [
      "giga",
      "G",
      "10⁹"
    ],
    [
      "mega",
      "M",
      "10⁶"
    ],
    [
      "kilo",
      "k",
      "10³"
    ],
    [
      "hecto",
      "h",
      "10²"
    ],
    [
      "deca",
      "da",
      "10¹"
    ],
    [
      "deci",
      "d",
      "10⁻¹"
    ],
    [
      "centi",
      "c",
      "10⁻²"
    ],
    [
      "milli",
      "m",
      "10⁻³"
    ],
    [
      "micro",
      "µ",
      "10⁻⁶"
    ],
    [
      "nano",
      "n",
      "10⁻⁹"
    ],
    [
      "pico",
      "p",
      "10⁻¹²"
    ],
    [
      "femto",
      "f",
      "10⁻¹⁵"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-metric-prefix-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
