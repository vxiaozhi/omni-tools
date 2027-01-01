import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "guests",
    "kind": "number",
    "label": {
      "en": "Guests",
      "zh": "宾客数"
    },
    "defaultValue": 20,
    "min": 0,
    "max": 10000,
    "step": 1
  },
  {
    "id": "servings",
    "kind": "number",
    "label": {
      "en": "Servings per guest",
      "zh": "每人份数"
    },
    "defaultValue": 2,
    "min": 0,
    "max": 100,
    "step": 0.1
  },
  {
    "id": "purchaseExtra",
    "kind": "number",
    "label": {
      "en": "Purchase buffer (%)",
      "zh": "采购余量（%）"
    },
    "defaultValue": 15,
    "min": 0,
    "max": 100,
    "step": 0.1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Required servings",
        "zh": "所需份数"
      },
      "expression": "guests*servings"
    },
    {
      "label": {
        "en": "Recommended servings",
        "zh": "建议准备份数"
      },
      "expression": "guests*servings*(1+purchaseExtra/100)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-food-quantity-estimator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
