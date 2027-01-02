import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "demand",
    "kind": "number",
    "label": {
      "en": "Annual demand",
      "zh": "年需求量"
    },
    "defaultValue": 12000,
    "min": 0,
    "max": 1000000000000,
    "step": 1
  },
  {
    "id": "orderCost",
    "kind": "number",
    "label": {
      "en": "Cost per order",
      "zh": "每次订货成本"
    },
    "defaultValue": 50,
    "min": 0,
    "max": 1000000000,
    "step": 0.01
  },
  {
    "id": "holdingCost",
    "kind": "number",
    "label": {
      "en": "Holding cost per unit",
      "zh": "单位持有成本"
    },
    "defaultValue": 2,
    "min": 0.0001,
    "max": 1000000000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "EOQ",
        "zh": "经济订货批量"
      },
      "expression": "sqrt(2*demand*orderCost/holdingCost)"
    }
  ],
  "validations": [
    {
      "expression": "holdingCost > 0",
      "error": {
        "en": "Holding cost must be positive",
        "zh": "单位持有成本必须大于 0"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-economic-order-quantity.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
