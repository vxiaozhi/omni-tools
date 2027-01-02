import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "numerator",
    "kind": "number",
    "label": {
      "en": "Numerator",
      "zh": "分子"
    },
    "defaultValue": 3,
    "min": -1000000000000,
    "max": 1000000000000,
    "step": "any"
  },
  {
    "id": "denominator",
    "kind": "number",
    "label": {
      "en": "Denominator",
      "zh": "分母"
    },
    "defaultValue": 8,
    "min": -1000000000000,
    "max": 1000000000000,
    "step": "any"
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Decimal",
        "zh": "小数"
      },
      "expression": "numerator/denominator"
    },
    {
      "label": {
        "en": "Percent",
        "zh": "百分比"
      },
      "expression": "numerator/denominator*100",
      "suffix": "%"
    }
  ],
  "validations": [
    {
      "expression": "denominator != 0",
      "error": {
        "en": "Denominator must not be zero",
        "zh": "分母不能为 0"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-fraction-decimal-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
