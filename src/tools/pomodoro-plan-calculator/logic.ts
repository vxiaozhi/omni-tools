import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "tasks",
    "kind": "number",
    "label": {
      "en": "Tasks",
      "zh": "任务数"
    },
    "defaultValue": 4,
    "min": 1,
    "max": 100,
    "step": 1
  },
  {
    "id": "minutesPerTask",
    "kind": "number",
    "label": {
      "en": "Focus minutes per task",
      "zh": "每任务专注分钟"
    },
    "defaultValue": 25,
    "min": 1,
    "max": 240,
    "step": 1
  },
  {
    "id": "breakMinutes",
    "kind": "number",
    "label": {
      "en": "Break minutes",
      "zh": "休息分钟"
    },
    "defaultValue": 5,
    "min": 0,
    "max": 120,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Focus sessions",
        "zh": "专注轮次"
      },
      "expression": "tasks"
    },
    {
      "label": {
        "en": "Total focus time",
        "zh": "总专注分钟"
      },
      "expression": "tasks*minutesPerTask"
    },
    {
      "label": {
        "en": "Total break time",
        "zh": "总休息分钟"
      },
      "expression": "tasks*breakMinutes"
    },
    {
      "label": {
        "en": "Total elapsed",
        "zh": "总耗时分钟"
      },
      "expression": "tasks*(minutesPerTask+breakMinutes)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-pomodoro-plan-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
