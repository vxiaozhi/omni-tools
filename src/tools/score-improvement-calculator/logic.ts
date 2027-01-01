import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "previous",
    "kind": "number",
    "label": {
      "en": "Previous score",
      "zh": "上次成绩"
    },
    "defaultValue": 72,
    "min": 0,
    "max": 1000000000,
    "step": 0.1
  },
  {
    "id": "current",
    "kind": "number",
    "label": {
      "en": "Current score",
      "zh": "本次成绩"
    },
    "defaultValue": 84,
    "min": 0,
    "max": 1000000000,
    "step": 0.1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Point change",
        "zh": "分数变化"
      },
      "expression": "current-previous"
    },
    {
      "label": {
        "en": "Percent improvement",
        "zh": "提升百分比"
      },
      "expression": "if(previous==0,0,(current-previous)/previous*100)",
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
    filename: "omnitools-score-improvement-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
