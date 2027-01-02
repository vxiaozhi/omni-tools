import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "principal",
    "kind": "number",
    "label": {
      "en": "Principal",
      "zh": "本金"
    },
    "defaultValue": 10000,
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
    "defaultValue": 4.5,
    "min": 0,
    "max": 1000,
    "step": 0.01
  },
  {
    "id": "months",
    "kind": "number",
    "label": {
      "en": "Term (months)",
      "zh": "期限（月）"
    },
    "defaultValue": 12,
    "min": 1,
    "max": 1200,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Interest",
        "zh": "利息"
      },
      "expression": "principal*(1+rate/100/12)^months-principal"
    },
    {
      "label": {
        "en": "Maturity value",
        "zh": "到期金额"
      },
      "expression": "principal*(1+rate/100/12)^months"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-cd-maturity-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
