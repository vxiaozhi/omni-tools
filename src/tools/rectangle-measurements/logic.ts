import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "w",
    "kind": "number",
    "label": {
      "en": "Width",
      "zh": "宽"
    },
    "defaultValue": 8,
    "min": 0,
    "max": 1000000000000,
    "step": "any"
  },
  {
    "id": "h",
    "kind": "number",
    "label": {
      "en": "Height",
      "zh": "高"
    },
    "defaultValue": 6,
    "min": 0,
    "max": 1000000000000,
    "step": "any"
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Area",
        "zh": "面积"
      },
      "expression": "w*h"
    },
    {
      "label": {
        "en": "Perimeter",
        "zh": "周长"
      },
      "expression": "2*(w+h)"
    },
    {
      "label": {
        "en": "Diagonal",
        "zh": "对角线"
      },
      "expression": "sqrt(w^2+h^2)"
    }
  ],
  "validations": [
    {
      "expression": "w >= 0 && h >= 0",
      "error": {
        "en": "Dimensions cannot be negative",
        "zh": "尺寸不能为负数"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-rectangle-measurements.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
