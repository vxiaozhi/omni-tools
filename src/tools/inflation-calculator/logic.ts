import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "amount",
    "kind": "number",
    "label": {
      "en": "Amount",
      "zh": "金额"
    },
    "defaultValue": 1000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "inflation",
    "kind": "number",
    "label": {
      "en": "Annual inflation (%)",
      "zh": "年通胀率（%）"
    },
    "defaultValue": 3,
    "min": -100,
    "max": 1000,
    "step": 0.01
  },
  {
    "id": "years",
    "kind": "number",
    "label": {
      "en": "Years",
      "zh": "年数"
    },
    "defaultValue": 10,
    "min": 0,
    "max": 200,
    "step": 0.1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Future nominal cost",
        "zh": "未来名义成本"
      },
      "expression": "amount*(1+inflation/100)^years"
    },
    {
      "label": {
        "en": "Purchasing power",
        "zh": "实际购买力"
      },
      "expression": "amount/(1+inflation/100)^years"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-inflation-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
