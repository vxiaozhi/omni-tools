import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "cash",
    "kind": "number",
    "label": {
      "en": "Current cash",
      "zh": "当前现金"
    },
    "defaultValue": 380000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "monthlyBurn",
    "kind": "number",
    "label": {
      "en": "Monthly net burn",
      "zh": "月净消耗"
    },
    "defaultValue": 45000,
    "min": 0.01,
    "max": 1000000000000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Runway months",
        "zh": "现金可支撑月数"
      },
      "expression": "cash/monthlyBurn"
    },
    {
      "label": {
        "en": "Runway years",
        "zh": "现金可支撑年数"
      },
      "expression": "cash/monthlyBurn/12"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-cash-runway-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
