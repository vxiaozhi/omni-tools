import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "waist",
    "kind": "number",
    "label": {
      "en": "Waist circumference",
      "zh": "腰围"
    },
    "defaultValue": 80,
    "min": 1,
    "max": 500,
    "step": 0.1
  },
  {
    "id": "height",
    "kind": "number",
    "label": {
      "en": "Height",
      "zh": "身高"
    },
    "defaultValue": 175,
    "min": 1,
    "max": 500,
    "step": 0.1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Waist-to-height ratio",
        "zh": "腰高比"
      },
      "expression": "waist/height"
    },
    {
      "label": {
        "en": "Ratio percent",
        "zh": "腰高比百分比"
      },
      "expression": "waist/height*100",
      "suffix": "%"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-waist-to-height-ratio.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
