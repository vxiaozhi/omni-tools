import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "distance",
    "kind": "number",
    "label": {
      "en": "Trip distance (km)",
      "zh": "行程距离（km）"
    },
    "defaultValue": 500,
    "min": 0,
    "max": 10000000,
    "step": 0.1
  },
  {
    "id": "efficiency",
    "kind": "number",
    "label": {
      "en": "Consumption (L/100km)",
      "zh": "百公里油耗（L）"
    },
    "defaultValue": 7.5,
    "min": 0.1,
    "max": 200,
    "step": 0.1
  },
  {
    "id": "price",
    "kind": "number",
    "label": {
      "en": "Fuel price per liter",
      "zh": "每升油价"
    },
    "defaultValue": 1.7,
    "min": 0,
    "max": 10000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Fuel needed",
        "zh": "所需油量"
      },
      "expression": "distance/100*efficiency",
      "suffix": "L"
    },
    {
      "label": {
        "en": "Trip fuel cost",
        "zh": "燃油费用"
      },
      "expression": "distance/100*efficiency*price"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-fuel-cost-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
