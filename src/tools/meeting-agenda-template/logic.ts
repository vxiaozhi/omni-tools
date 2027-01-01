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
    "defaultValue": "## {{title}}\n\n**Goal:** {{goal}}\n**Time:** {{duration}} minutes\n\n1. Context — {{contextMinutes}} min\n2. Discussion — {{discussionMinutes}} min\n3. Decisions — {{decisionMinutes}} min\n4. Actions and owners — {{actionMinutes}} min"
  },
  {
    "id": "title",
    "kind": "text",
    "label": {
      "en": "Meeting title",
      "zh": "会议主题"
    },
    "defaultValue": "Weekly planning"
  },
  {
    "id": "goal",
    "kind": "text",
    "label": {
      "en": "Goal",
      "zh": "目标"
    },
    "defaultValue": "Align on the week's priorities"
  },
  {
    "id": "duration",
    "kind": "number",
    "label": {
      "en": "Duration (minutes)",
      "zh": "时长（分钟）"
    },
    "defaultValue": 30,
    "min": 1,
    "max": 480,
    "step": 1
  },
  {
    "id": "contextMinutes",
    "kind": "number",
    "label": {
      "en": "Context minutes",
      "zh": "背景分钟"
    },
    "defaultValue": 5,
    "min": 0,
    "max": 480,
    "step": 1
  },
  {
    "id": "discussionMinutes",
    "kind": "number",
    "label": {
      "en": "Discussion minutes",
      "zh": "讨论分钟"
    },
    "defaultValue": 15,
    "min": 0,
    "max": 480,
    "step": 1
  },
  {
    "id": "decisionMinutes",
    "kind": "number",
    "label": {
      "en": "Decision minutes",
      "zh": "决策分钟"
    },
    "defaultValue": 5,
    "min": 0,
    "max": 480,
    "step": 1
  },
  {
    "id": "actionMinutes",
    "kind": "number",
    "label": {
      "en": "Actions minutes",
      "zh": "行动分钟"
    },
    "defaultValue": 5,
    "min": 0,
    "max": 480,
    "step": 1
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
    filename: "omnitools-meeting-agenda-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
