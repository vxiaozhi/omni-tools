import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "words",
    "kind": "number",
    "label": {
      "en": "Word count",
      "zh": "字数"
    },
    "defaultValue": 2500,
    "min": 0,
    "max": 1000000000,
    "step": 1
  },
  {
    "id": "wpm",
    "kind": "number",
    "label": {
      "en": "Reading speed (words/min)",
      "zh": "阅读速度（词/分）"
    },
    "defaultValue": 220,
    "min": 1,
    "max": 5000,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Reading minutes",
        "zh": "阅读分钟"
      },
      "expression": "words/wpm"
    },
    {
      "label": {
        "en": "Reading time",
        "zh": "阅读小时"
      },
      "expression": "words/wpm/60"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-reading-time-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
