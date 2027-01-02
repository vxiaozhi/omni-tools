import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "coupon",
    "kind": "number",
    "label": {
      "en": "Annual coupon payment",
      "zh": "年票息"
    },
    "defaultValue": 50,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "price",
    "kind": "number",
    "label": {
      "en": "Bond price",
      "zh": "债券价格"
    },
    "defaultValue": 950,
    "min": 0.01,
    "max": 1000000000000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Current yield",
        "zh": "当前收益率"
      },
      "expression": "coupon/price*100",
      "suffix": "%"
    },
    {
      "label": {
        "en": "Current yield decimal",
        "zh": "当前收益率小数"
      },
      "expression": "coupon/price"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-bond-current-yield.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
