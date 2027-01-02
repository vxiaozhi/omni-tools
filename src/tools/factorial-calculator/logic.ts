import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "n",
    "kind": "number",
    "label": {
      "en": "n",
      "zh": "n"
    },
    "defaultValue": 10,
    "min": 0,
    "max": 170,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "n factorial",
        "zh": "n 的阶乘"
      },
      "expression": "factorial(n)"
    }
  ],
  "validations": [
    {
      "expression": "n >= 0 && n <= 170 && n == floor(n)",
      "error": {
        "en": "n must be an integer from 0 to 170",
        "zh": "n 必须是 0 到 170 的整数"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-factorial-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
