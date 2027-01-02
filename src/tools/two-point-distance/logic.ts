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
    "defaultValue": 0,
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
    "defaultValue": 0,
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
    "defaultValue": 3,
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
    "defaultValue": 4,
    "min": -1000000000,
    "max": 1000000000,
    "step": "any"
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Distance",
        "zh": "距离"
      },
      "expression": "sqrt((x2-x1)^2+(y2-y1)^2)"
    },
    {
      "label": {
        "en": "Midpoint x",
        "zh": "中点 x"
      },
      "expression": "(x1+x2)/2"
    },
    {
      "label": {
        "en": "Midpoint y",
        "zh": "中点 y"
      },
      "expression": "(y1+y2)/2"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-two-point-distance.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
