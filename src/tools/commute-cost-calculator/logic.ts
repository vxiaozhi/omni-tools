import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "distance",
    "kind": "number",
    "label": {
      "en": "One-way distance (km)",
      "zh": "单程距离（km）"
    },
    "defaultValue": 15,
    "min": 0,
    "max": 10000,
    "step": 0.1
  },
  {
    "id": "days",
    "kind": "number",
    "label": {
      "en": "Commute days",
      "zh": "通勤天数"
    },
    "defaultValue": 22,
    "min": 0,
    "max": 366,
    "step": 1
  },
  {
    "id": "efficiency",
    "kind": "number",
    "label": {
      "en": "Consumption (L/100km)",
      "zh": "百公里油耗"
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
        "en": "Monthly distance",
        "zh": "月里程"
      },
      "expression": "distance*2*days",
      "suffix": "km"
    },
    {
      "label": {
        "en": "Monthly fuel cost",
        "zh": "月燃油费"
      },
      "expression": "distance*2*days/100*efficiency*price"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-commute-cost-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
