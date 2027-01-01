import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "r",
    "kind": "number",
    "label": {
      "en": "Radius",
      "zh": "半径"
    },
    "defaultValue": 3,
    "min": 0,
    "max": 1000000000,
    "step": "any"
  },
  {
    "id": "h",
    "kind": "number",
    "label": {
      "en": "Height",
      "zh": "高"
    },
    "defaultValue": 8,
    "min": 0,
    "max": 1000000000,
    "step": "any"
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Volume",
        "zh": "体积"
      },
      "expression": "3.141592653589793*r^2*h"
    },
    {
      "label": {
        "en": "Total surface area",
        "zh": "总表面积"
      },
      "expression": "2*3.141592653589793*r*(r+h)"
    }
  ],
  "validations": [
    {
      "expression": "r >= 0 && h >= 0",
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
    filename: "omnitools-cylinder-measurements.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
