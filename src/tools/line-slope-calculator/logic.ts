import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "x1",
    "kind": "number",
    "label": {
      "en": "x₁",
      "zh": "x₁"
    },
    "defaultValue": 1,
    "min": -1000000000,
    "max": 1000000000,
    "step": "any"
  },
  {
    "id": "y1",
    "kind": "number",
    "label": {
      "en": "y₁",
      "zh": "y₁"
    },
    "defaultValue": 2,
    "min": -1000000000,
    "max": 1000000000,
    "step": "any"
  },
  {
    "id": "x2",
    "kind": "number",
    "label": {
      "en": "x₂",
      "zh": "x₂"
    },
    "defaultValue": 5,
    "min": -1000000000,
    "max": 1000000000,
    "step": "any"
  },
  {
    "id": "y2",
    "kind": "number",
    "label": {
      "en": "y₂",
      "zh": "y₂"
    },
    "defaultValue": 11,
    "min": -1000000000,
    "max": 1000000000,
    "step": "any"
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Slope",
        "zh": "斜率"
      },
      "expression": "(y2-y1)/(x2-x1)"
    },
    {
      "label": {
        "en": "Angle",
        "zh": "角度"
      },
      "expression": "atan((y2-y1)/(x2-x1))*180/3.141592653589793",
      "suffix": "°"
    },
    {
      "label": {
        "en": "Y-intercept",
        "zh": "纵截距"
      },
      "expression": "y1 - (y2-y1)/(x2-x1)*x1"
    }
  ],
  "validations": [
    {
      "expression": "x1 != x2",
      "error": {
        "en": "x coordinates must differ",
        "zh": "两个 x 坐标不能相同"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-line-slope-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
