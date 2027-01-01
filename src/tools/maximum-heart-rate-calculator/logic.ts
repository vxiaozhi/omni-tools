import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "age",
    "kind": "number",
    "label": {
      "en": "Age",
      "zh": "年龄"
    },
    "defaultValue": 30,
    "min": 1,
    "max": 120,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "220 minus age",
        "zh": "220 减年龄"
      },
      "expression": "220-age",
      "suffix": "bpm"
    },
    {
      "label": {
        "en": "Tanaka formula",
        "zh": "Tanaka 公式"
      },
      "expression": "208-0.7*age",
      "suffix": "bpm"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-maximum-heart-rate-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
