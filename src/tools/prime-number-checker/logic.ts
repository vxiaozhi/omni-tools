import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "n",
    "kind": "number",
    "label": {
      "en": "Integer",
      "zh": "整数"
    },
    "defaultValue": 97,
    "min": -1000000000,
    "max": 1000000000,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Prime result",
        "zh": "质数结果"
      },
      "expression": "isprime(n)"
    },
    {
      "label": {
        "en": "Next prime offset",
        "zh": "质数标记"
      },
      "expression": "isprime(n) == 1 ? 1 : 0"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-prime-number-checker.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
