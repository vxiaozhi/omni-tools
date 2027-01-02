import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "a",
    "kind": "number",
    "label": {
      "en": "Base a",
      "zh": "上底"
    },
    "defaultValue": 6,
    "min": 0,
    "max": 1000000000,
    "step": "any"
  },
  {
    "id": "b",
    "kind": "number",
    "label": {
      "en": "Base b",
      "zh": "下底"
    },
    "defaultValue": 10,
    "min": 0,
    "max": 1000000000,
    "step": "any"
  },
  {
    "id": "h",
    "kind": "number",
    "label": {
      "en": "Height",
      "zh": "高"
    },
    "defaultValue": 4,
    "min": 0,
    "max": 1000000000,
    "step": "any"
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Area",
        "zh": "面积"
      },
      "expression": "(a+b)*h/2"
    },
    {
      "label": {
        "en": "Midline",
        "zh": "中位线"
      },
      "expression": "(a+b)/2"
    }
  ],
  "validations": [
    {
      "expression": "a >= 0 && b >= 0 && h >= 0",
      "error": {
        "en": "Dimensions cannot be negative",
        "zh": "尺寸不能为负数"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-trapezoid-measurements.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
