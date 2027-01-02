import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "words",
    "kind": "number",
    "label": {
      "en": "Words read",
      "zh": "阅读词数"
    },
    "defaultValue": 600,
    "min": 0,
    "max": 1000000000,
    "step": 1
  },
  {
    "id": "seconds",
    "kind": "number",
    "label": {
      "en": "Time (seconds)",
      "zh": "用时（秒）"
    },
    "defaultValue": 150,
    "min": 0.01,
    "max": 1000000000,
    "step": 0.1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Words per minute",
        "zh": "每分钟词数"
      },
      "expression": "words/(seconds/60)"
    },
    {
      "label": {
        "en": "Words per second",
        "zh": "每秒词数"
      },
      "expression": "words/seconds"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-reading-speed-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
