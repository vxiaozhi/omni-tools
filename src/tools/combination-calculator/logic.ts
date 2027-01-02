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
  },
  {
    "id": "r",
    "kind": "number",
    "label": {
      "en": "r",
      "zh": "r"
    },
    "defaultValue": 3,
    "min": 0,
    "max": 170,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Combinations",
        "zh": "组合数"
      },
      "expression": "factorial(n)/(factorial(r)*factorial(n-r))"
    }
  ],
  "validations": [
    {
      "expression": "r >= 0 && r <= n",
      "error": {
        "en": "r must be between 0 and n",
        "zh": "r 必须在 0 到 n 之间"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-combination-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
