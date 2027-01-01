import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "x",
    "kind": "number",
    "label": {
      "en": "Value",
      "zh": "数值"
    },
    "defaultValue": 1000,
    "min": 1e-9,
    "max": 1000000000000000,
    "step": 0.0001
  },
  {
    "id": "base",
    "kind": "number",
    "label": {
      "en": "Base",
      "zh": "底数"
    },
    "defaultValue": 10,
    "min": 0.0001,
    "max": 10000,
    "step": 0.0001
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Logarithm",
        "zh": "对数"
      },
      "expression": "ln(x)/ln(base)"
    }
  ],
  "validations": [
    {
      "expression": "x > 0 && base > 0 && base != 1",
      "error": {
        "en": "x and base must be positive and base cannot be 1",
        "zh": "x 和底数必须为正数且底数不能为 1"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-logarithm-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
