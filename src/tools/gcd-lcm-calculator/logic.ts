import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "a",
    "kind": "number",
    "label": {
      "en": "First integer",
      "zh": "第一个整数"
    },
    "defaultValue": 48,
    "min": -1000000000,
    "max": 1000000000,
    "step": 1
  },
  {
    "id": "b",
    "kind": "number",
    "label": {
      "en": "Second integer",
      "zh": "第二个整数"
    },
    "defaultValue": -18,
    "min": -1000000000,
    "max": 1000000000,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Greatest common divisor",
        "zh": "最大公约数"
      },
      "expression": "gcd(a,b)"
    },
    {
      "label": {
        "en": "Least common multiple",
        "zh": "最小公倍数"
      },
      "expression": "lcm(a,b)"
    }
  ],
  "validations": [
    {
      "expression": "a != 0 || b != 0",
      "error": {
        "en": "At least one integer must be nonzero",
        "zh": "至少一个整数不能为 0"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-gcd-lcm-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
