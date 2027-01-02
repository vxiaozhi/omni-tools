import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "distance",
    "kind": "number",
    "label": {
      "en": "Distance (km)",
      "zh": "距离（km）"
    },
    "defaultValue": 5,
    "min": 0.01,
    "max": 10000,
    "step": 0.01
  },
  {
    "id": "minutes",
    "kind": "number",
    "label": {
      "en": "Total time (minutes)",
      "zh": "总时间（分钟）"
    },
    "defaultValue": 30,
    "min": 0.1,
    "max": 100000,
    "step": 0.1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Pace",
        "zh": "配速"
      },
      "expression": "minutes/distance",
      "suffix": "min/km"
    },
    {
      "label": {
        "en": "Speed",
        "zh": "速度"
      },
      "expression": "distance/(minutes/60)",
      "suffix": "km/h"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-pace-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
