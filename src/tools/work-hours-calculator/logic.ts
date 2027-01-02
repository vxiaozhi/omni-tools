import { createDateRunner } from "../_shared/auto/date";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "start",
    "kind": "text",
    "label": {
      "en": "Start time",
      "zh": "开始时间"
    },
    "defaultValue": "09:00"
  },
  {
    "id": "end",
    "kind": "text",
    "label": {
      "en": "End time",
      "zh": "结束时间"
    },
    "defaultValue": "17:30"
  },
  {
    "id": "breakMinutes",
    "kind": "number",
    "label": {
      "en": "Unpaid break (minutes)",
      "zh": "无薪休息（分钟）"
    },
    "defaultValue": 30,
    "min": 0,
    "max": 720,
    "step": 1
  },
  {
    "id": "hourlyRate",
    "kind": "number",
    "label": {
      "en": "Hourly rate",
      "zh": "时薪"
    },
    "defaultValue": 30,
    "min": 0,
    "max": 1000000,
    "step": 0.01
  }
];
const runner = createDateRunner("work-hours");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-work-hours-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
