import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "revenue",
    "kind": "number",
    "label": {
      "en": "Revenue",
      "zh": "收入"
    },
    "defaultValue": 100000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "cost",
    "kind": "number",
    "label": {
      "en": "Cost",
      "zh": "成本"
    },
    "defaultValue": 62000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Profit",
        "zh": "利润"
      },
      "expression": "revenue-cost"
    },
    {
      "label": {
        "en": "Profit margin",
        "zh": "利润率"
      },
      "expression": "(revenue-cost)/revenue*100",
      "suffix": "%"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-profit-margin-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
