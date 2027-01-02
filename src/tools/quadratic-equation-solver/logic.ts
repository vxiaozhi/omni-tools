import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "a",
    "kind": "number",
    "label": {
      "en": "a",
      "zh": "a"
    },
    "defaultValue": 1,
    "min": -1000000000,
    "max": 1000000000,
    "step": "any"
  },
  {
    "id": "b",
    "kind": "number",
    "label": {
      "en": "b",
      "zh": "b"
    },
    "defaultValue": -3,
    "min": -1000000000,
    "max": 1000000000,
    "step": "any"
  },
  {
    "id": "c",
    "kind": "number",
    "label": {
      "en": "c",
      "zh": "c"
    },
    "defaultValue": 2,
    "min": -1000000000,
    "max": 1000000000,
    "step": "any"
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Discriminant",
        "zh": "判别式"
      },
      "expression": "b^2 - 4*a*c"
    },
    {
      "label": {
        "en": "First real root",
        "zh": "第一个实根"
      },
      "expression": "(-b + sqrt(b^2 - 4*a*c)) / (2*a)"
    },
    {
      "label": {
        "en": "Second real root",
        "zh": "第二个实根"
      },
      "expression": "(-b - sqrt(b^2 - 4*a*c)) / (2*a)"
    }
  ],
  "validations": [
    {
      "expression": "a != 0",
      "error": {
        "en": "a must not be zero",
        "zh": "a 不能为 0"
      }
    },
    {
      "expression": "b^2 - 4*a*c >= 0",
      "error": {
        "en": "This equation has no real roots",
        "zh": "该方程没有实数根"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-quadratic-equation-solver.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
