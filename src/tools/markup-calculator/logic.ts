import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "cost",
    "kind": "number",
    "label": {
      "en": "Cost",
      "zh": "成本"
    },
    "defaultValue": 60,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "markup",
    "kind": "number",
    "label": {
      "en": "Markup (%)",
      "zh": "加价率（%）"
    },
    "defaultValue": 40,
    "min": 0,
    "max": 10000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Selling price",
        "zh": "售价"
      },
      "expression": "cost*(1+markup/100)"
    },
    {
      "label": {
        "en": "Profit",
        "zh": "利润"
      },
      "expression": "cost*markup/100"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-markup-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
