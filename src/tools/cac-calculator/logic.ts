import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "spend",
    "kind": "number",
    "label": {
      "en": "Sales and marketing spend",
      "zh": "销售与营销支出"
    },
    "defaultValue": 12000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "customers",
    "kind": "number",
    "label": {
      "en": "New customers",
      "zh": "新客户数"
    },
    "defaultValue": 40,
    "min": 0.01,
    "max": 1000000000,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "CAC",
        "zh": "获客成本"
      },
      "expression": "spend/customers"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-cac-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
