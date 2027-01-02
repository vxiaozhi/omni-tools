import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "watts",
    "kind": "number",
    "label": {
      "en": "Power (watts)",
      "zh": "功率（瓦）"
    },
    "defaultValue": 1200,
    "min": 0,
    "max": 1000000,
    "step": 1
  },
  {
    "id": "hours",
    "kind": "number",
    "label": {
      "en": "Hours per day",
      "zh": "每天小时"
    },
    "defaultValue": 4,
    "min": 0,
    "max": 24,
    "step": 0.1
  },
  {
    "id": "days",
    "kind": "number",
    "label": {
      "en": "Days",
      "zh": "天数"
    },
    "defaultValue": 30,
    "min": 0,
    "max": 366,
    "step": 1
  },
  {
    "id": "rate",
    "kind": "number",
    "label": {
      "en": "Price per kWh",
      "zh": "每千瓦时电价"
    },
    "defaultValue": 0.16,
    "min": 0,
    "max": 10000,
    "step": 0.001
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Energy used",
        "zh": "用电量"
      },
      "expression": "watts*hours*days/1000",
      "suffix": "kWh"
    },
    {
      "label": {
        "en": "Electricity cost",
        "zh": "电费"
      },
      "expression": "watts*hours*days/1000*rate"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-electricity-cost-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
