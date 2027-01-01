import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "dailyDemand",
    "kind": "number",
    "label": {
      "en": "Average daily demand",
      "zh": "日均需求"
    },
    "defaultValue": 40,
    "min": 0,
    "max": 1000000000,
    "step": 0.01
  },
  {
    "id": "leadTime",
    "kind": "number",
    "label": {
      "en": "Lead time (days)",
      "zh": "提前期（天）"
    },
    "defaultValue": 7,
    "min": 0,
    "max": 10000,
    "step": 0.1
  },
  {
    "id": "safetyStock",
    "kind": "number",
    "label": {
      "en": "Safety stock",
      "zh": "安全库存"
    },
    "defaultValue": 50,
    "min": 0,
    "max": 1000000000,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Reorder point",
        "zh": "再订货点"
      },
      "expression": "dailyDemand*leadTime+safetyStock"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-reorder-point-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
