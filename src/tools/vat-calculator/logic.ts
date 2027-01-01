import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "gross",
    "kind": "number",
    "label": {
      "en": "Gross amount",
      "zh": "含税金额"
    },
    "defaultValue": 120,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "rate",
    "kind": "number",
    "label": {
      "en": "VAT rate (%)",
      "zh": "增值税率（%）"
    },
    "defaultValue": 20,
    "min": 0,
    "max": 100,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Net amount",
        "zh": "不含税金额"
      },
      "expression": "gross/(1+rate/100)"
    },
    {
      "label": {
        "en": "VAT amount",
        "zh": "税额"
      },
      "expression": "gross-gross/(1+rate/100)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-vat-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
