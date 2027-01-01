import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "rent",
    "kind": "number",
    "label": {
      "en": "Monthly rent",
      "zh": "月租"
    },
    "defaultValue": 2200,
    "min": 0,
    "max": 1000000000,
    "step": 0.01
  },
  {
    "id": "price",
    "kind": "number",
    "label": {
      "en": "Home price",
      "zh": "房屋价格"
    },
    "defaultValue": 350000,
    "min": 0,
    "max": 1000000000000,
    "step": 1
  },
  {
    "id": "downPct",
    "kind": "number",
    "label": {
      "en": "Down payment (%)",
      "zh": "首付比例（%）"
    },
    "defaultValue": 20,
    "min": 0,
    "max": 100,
    "step": 0.1
  },
  {
    "id": "rate",
    "kind": "number",
    "label": {
      "en": "Mortgage rate (%)",
      "zh": "房贷利率（%）"
    },
    "defaultValue": 5.5,
    "min": 0,
    "max": 100,
    "step": 0.01
  },
  {
    "id": "years",
    "kind": "number",
    "label": {
      "en": "Comparison years",
      "zh": "对比年数"
    },
    "defaultValue": 10,
    "min": 1,
    "max": 50,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Rent paid",
        "zh": "累计租金"
      },
      "expression": "rent*12*years"
    },
    {
      "label": {
        "en": "Ownership outlay",
        "zh": "购房累计支出"
      },
      "expression": "price*downPct/100 + price*(1-downPct/100)*if(rate==0,1/(30*12),(rate/1200)/(1-(1+rate/1200)^(-360)))*years*12"
    },
    {
      "label": {
        "en": "Difference (buy minus rent)",
        "zh": "差额（买房减租房）"
      },
      "expression": "price*downPct/100 + price*(1-downPct/100)*if(rate==0,1/(30*12),(rate/1200)/(1-(1+rate/1200)^(-360)))*years*12 - rent*12*years"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-rent-vs-buy-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
