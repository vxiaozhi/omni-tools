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
    "defaultValue": 5,
    "min": 0,
    "max": 1000000000000,
    "step": "any"
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Diameter",
        "zh": "直径"
      },
      "expression": "2*r"
    },
    {
      "label": {
        "en": "Circumference",
        "zh": "周长"
      },
      "expression": "2*3.141592653589793*r"
    },
    {
      "label": {
        "en": "Area",
        "zh": "面积"
      },
      "expression": "3.141592653589793*r^2"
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
    filename: "omnitools-circle-measurements.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
