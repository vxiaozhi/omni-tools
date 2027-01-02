import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "debt",
    "kind": "number",
    "label": {
      "en": "Monthly debt payment",
      "zh": "每月债务支出"
    },
    "defaultValue": 1800,
    "min": 0,
    "max": 1000000000000,
    "step": 0.01
  },
  {
    "id": "income",
    "kind": "number",
    "label": {
      "en": "Gross monthly income",
      "zh": "月税前收入"
    },
    "defaultValue": 6500,
    "min": 0.01,
    "max": 1000000000000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Debt-to-income ratio",
        "zh": "债务收入比"
      },
      "expression": "debt/income*100",
      "suffix": "%"
    },
    {
      "label": {
        "en": "Ratio decimal",
        "zh": "比率小数"
      },
      "expression": "debt/income"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-debt-to-income-ratio.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
