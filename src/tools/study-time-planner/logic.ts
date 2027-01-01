import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "topics",
    "kind": "number",
    "label": {
      "en": "Topics",
      "zh": "主题数"
    },
    "defaultValue": 6,
    "min": 0,
    "max": 1000,
    "step": 1
  },
  {
    "id": "minutes",
    "kind": "number",
    "label": {
      "en": "Minutes per topic",
      "zh": "每主题分钟"
    },
    "defaultValue": 35,
    "min": 0,
    "max": 10000,
    "step": 1
  },
  {
    "id": "review",
    "kind": "number",
    "label": {
      "en": "Review buffer (%)",
      "zh": "复习缓冲（%）"
    },
    "defaultValue": 20,
    "min": 0,
    "max": 500,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Core study minutes",
        "zh": "核心学习分钟"
      },
      "expression": "topics*minutes"
    },
    {
      "label": {
        "en": "Total planned minutes",
        "zh": "总规划分钟"
      },
      "expression": "topics*minutes*(1+review/100)"
    },
    {
      "label": {
        "en": "Total hours",
        "zh": "总小时"
      },
      "expression": "topics*minutes*(1+review/100)/60"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-study-time-planner.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
