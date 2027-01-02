import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "attendees",
    "kind": "number",
    "label": {
      "en": "Attendees",
      "zh": "参会人数"
    },
    "defaultValue": 6,
    "min": 1,
    "max": 10000,
    "step": 1
  },
  {
    "id": "hourlyRate",
    "kind": "number",
    "label": {
      "en": "Average hourly cost",
      "zh": "平均小时成本"
    },
    "defaultValue": 45,
    "min": 0,
    "max": 1000000000,
    "step": 0.01
  },
  {
    "id": "minutes",
    "kind": "number",
    "label": {
      "en": "Duration (minutes)",
      "zh": "会议时长（分钟）"
    },
    "defaultValue": 45,
    "min": 1,
    "max": 1440,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Meeting cost",
        "zh": "会议成本"
      },
      "expression": "attendees*hourlyRate*minutes/60"
    },
    {
      "label": {
        "en": "Person-hours",
        "zh": "人时"
      },
      "expression": "attendees*minutes/60"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-meeting-cost-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
