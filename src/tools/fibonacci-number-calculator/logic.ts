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
    "defaultValue": 20,
    "min": 0,
    "max": 1475,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Fibonacci number",
        "zh": "斐波那契数"
      },
      "expression": "fib(n)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-fibonacci-number-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
