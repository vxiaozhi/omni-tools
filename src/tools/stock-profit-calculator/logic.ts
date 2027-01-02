import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "buy",
    "kind": "number",
    "label": {
      "en": "Buy price",
      "zh": "买入价"
    },
    "defaultValue": 100,
    "min": 0,
    "max": 1000000000,
    "step": 0.01
  },
  {
    "id": "sell",
    "kind": "number",
    "label": {
      "en": "Sell price",
      "zh": "卖出价"
    },
    "defaultValue": 125,
    "min": 0,
    "max": 1000000000,
    "step": 0.01
  },
  {
    "id": "shares",
    "kind": "number",
    "label": {
      "en": "Shares",
      "zh": "股数"
    },
    "defaultValue": 10,
    "min": 0,
    "max": 1000000000,
    "step": 1
  },
  {
    "id": "fees",
    "kind": "number",
    "label": {
      "en": "Total fees",
      "zh": "总费用"
    },
    "defaultValue": 5,
    "min": 0,
    "max": 1000000000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Profit",
        "zh": "收益"
      },
      "expression": "(sell-buy)*shares-fees"
    },
    {
      "label": {
        "en": "Return",
        "zh": "收益率"
      },
      "expression": "((sell-buy)*shares-fees)/(buy*shares)*100",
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
    filename: "omnitools-stock-profit-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
