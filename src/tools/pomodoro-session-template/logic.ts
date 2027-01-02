import { createTextRunner } from "../_shared/auto/text";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Template",
      "zh": "模板"
    },
    "defaultValue": "Focus on {{task}} for {{focus}} minutes.\n\nDone when:\n- {{done1}}\n- {{done2}}\n\nBreak for {{break}} minutes and record the next step."
  },
  {
    "id": "task",
    "kind": "text",
    "label": {
      "en": "Task",
      "zh": "任务"
    },
    "defaultValue": "finish the tool specification"
  },
  {
    "id": "focus",
    "kind": "number",
    "label": {
      "en": "Focus minutes",
      "zh": "专注分钟"
    },
    "defaultValue": 25,
    "min": 1,
    "max": 240,
    "step": 1
  },
  {
    "id": "break",
    "kind": "number",
    "label": {
      "en": "Break minutes",
      "zh": "休息分钟"
    },
    "defaultValue": 5,
    "min": 0,
    "max": 120,
    "step": 1
  },
  {
    "id": "done1",
    "kind": "text",
    "label": {
      "en": "Done criterion 1",
      "zh": "完成标准 1"
    },
    "defaultValue": "implementation is complete"
  },
  {
    "id": "done2",
    "kind": "text",
    "label": {
      "en": "Done criterion 2",
      "zh": "完成标准 2"
    },
    "defaultValue": "tests pass"
  }
];
const config = {
  "operation": "template"
};
const runner = createTextRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-pomodoro-session-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
