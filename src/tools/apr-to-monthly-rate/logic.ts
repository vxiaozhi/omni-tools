import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "apr",
    "kind": "number",
    "label": {
      "en": "APR (%)",
      "zh": "年化利率（%）"
    },
    "defaultValue": 18,
    "min": 0,
    "max": 1000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Monthly rate",
        "zh": "月利率"
      },
      "expression": "apr/12",
      "suffix": "%"
    },
    {
      "label": {
        "en": "Monthly decimal",
        "zh": "月利率小数"
      },
      "expression": "apr/1200"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-apr-to-monthly-rate.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
