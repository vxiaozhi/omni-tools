import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "guests",
    "kind": "number",
    "label": {
      "en": "Guests",
      "zh": "宾客数"
    },
    "defaultValue": 20,
    "min": 0,
    "max": 10000,
    "step": 1
  },
  {
    "id": "drinks",
    "kind": "number",
    "label": {
      "en": "Drinks per guest",
      "zh": "每人杯数"
    },
    "defaultValue": 3,
    "min": 0,
    "max": 100,
    "step": 1
  },
  {
    "id": "glassMl",
    "kind": "number",
    "label": {
      "en": "Serving size (mL)",
      "zh": "每杯容量（mL）"
    },
    "defaultValue": 250,
    "min": 1,
    "max": 5000,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Total servings",
        "zh": "总杯数"
      },
      "expression": "guests*drinks"
    },
    {
      "label": {
        "en": "Total volume",
        "zh": "总体积"
      },
      "expression": "guests*drinks*glassMl/1000",
      "suffix": "L"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-party-drink-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
