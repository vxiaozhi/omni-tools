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
      "en": "Quantity",
      "zh": "物理量"
    },
    {
      "en": "Unit",
      "zh": "单位"
    },
    {
      "en": "Symbol",
      "zh": "符号"
    }
  ],
  "rows": [
    [
      "Length",
      "meter",
      "m"
    ],
    [
      "Mass",
      "kilogram",
      "kg"
    ],
    [
      "Time",
      "second",
      "s"
    ],
    [
      "Electric current",
      "ampere",
      "A"
    ],
    [
      "Temperature",
      "kelvin",
      "K"
    ],
    [
      "Amount",
      "mole",
      "mol"
    ],
    [
      "Luminous intensity",
      "candela",
      "cd"
    ],
    [
      "Frequency",
      "hertz",
      "Hz"
    ],
    [
      "Force",
      "newton",
      "N"
    ],
    [
      "Energy",
      "joule",
      "J"
    ],
    [
      "Power",
      "watt",
      "W"
    ],
    [
      "Pressure",
      "pascal",
      "Pa"
    ],
    [
      "Electric charge",
      "coulomb",
      "C"
    ],
    [
      "Voltage",
      "volt",
      "V"
    ],
    [
      "Resistance",
      "ohm",
      "Ω"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-si-unit-symbol-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
