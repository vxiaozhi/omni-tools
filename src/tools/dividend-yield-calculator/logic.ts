import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "dividend",
    "kind": "number",
    "label": {
      "en": "Annual dividend per share",
      "zh": "每股年股息"
    },
    "defaultValue": 2.4,
    "min": 0,
    "max": 1000000000,
    "step": 0.001
  },
  {
    "id": "price",
    "kind": "number",
    "label": {
      "en": "Share price",
      "zh": "股价"
    },
    "defaultValue": 60,
    "min": 0.01,
    "max": 1000000000000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Dividend yield",
        "zh": "股息率"
      },
      "expression": "dividend/price*100",
      "suffix": "%"
    },
    {
      "label": {
        "en": "Dividend yield decimal",
        "zh": "股息率小数"
      },
      "expression": "dividend/price"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-dividend-yield-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
