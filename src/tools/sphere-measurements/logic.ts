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
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Volume",
        "zh": "体积"
      },
      "expression": "(4/3)*3.141592653589793*r^3"
    },
    {
      "label": {
        "en": "Surface area",
        "zh": "表面积"
      },
      "expression": "4*3.141592653589793*r^2"
    }
  ],
  "validations": [
    {
      "expression": "r >= 0",
      "error": {
        "en": "Radius cannot be negative",
        "zh": "半径不能为负数"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-sphere-measurements.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
