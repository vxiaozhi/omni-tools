import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "principal",
    "kind": "number",
    "label": {
      "en": "Present value",
      "zh": "现值"
    },
    "defaultValue": 100000,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "rate",
    "kind": "number",
    "label": {
      "en": "Annual rate (%)",
      "zh": "年利率（%）"
    },
    "defaultValue": 5,
    "min": 0,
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
    "defaultValue": 20,
    "min": 0.1,
    "max": 100,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Monthly payment",
        "zh": "月供"
      },
      "expression": "principal*if(rate==0,1/(years*12),(rate/1200)/(1-(1+rate/1200)^(-years*12)))"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-annuity-payment-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
