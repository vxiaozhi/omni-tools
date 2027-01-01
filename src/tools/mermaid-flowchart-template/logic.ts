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
    "defaultValue": "flowchart {{direction}}\n  {{start}}[\"{{startLabel}}\"] --> {{decision}}{\"{{decisionLabel}}\"}\n  {{decision}} -->|Yes| {{yes}}[\"{{yesLabel}}\"]\n  {{decision}} -->|No| {{no}}[\"{{noLabel}}\"]"
  },
  {
    "id": "direction",
    "kind": "select",
    "label": {
      "en": "Direction",
      "zh": "方向"
    },
    "defaultValue": "TD",
    "options": [
      {
        "value": "TD",
        "label": {
          "en": "Top down",
          "zh": "从上到下"
        }
      },
      {
        "value": "LR",
        "label": {
          "en": "Left to right",
          "zh": "从左到右"
        }
      }
    ]
  },
  {
    "id": "start",
    "kind": "text",
    "label": {
      "en": "Start ID",
      "zh": "开始节点 ID"
    },
    "defaultValue": "A"
  },
  {
    "id": "startLabel",
    "kind": "text",
    "label": {
      "en": "Start label",
      "zh": "开始标签"
    },
    "defaultValue": "Start"
  },
  {
    "id": "decision",
    "kind": "text",
    "label": {
      "en": "Decision ID",
      "zh": "判断节点 ID"
    },
    "defaultValue": "B"
  },
  {
    "id": "decisionLabel",
    "kind": "text",
    "label": {
      "en": "Decision label",
      "zh": "判断标签"
    },
    "defaultValue": "Valid?"
  },
  {
    "id": "yes",
    "kind": "text",
    "label": {
      "en": "Yes ID",
      "zh": "是节点 ID"
    },
    "defaultValue": "C"
  },
  {
    "id": "yesLabel",
    "kind": "text",
    "label": {
      "en": "Yes label",
      "zh": "是标签"
    },
    "defaultValue": "Continue"
  },
  {
    "id": "no",
    "kind": "text",
    "label": {
      "en": "No ID",
      "zh": "否节点 ID"
    },
    "defaultValue": "D"
  },
  {
    "id": "noLabel",
    "kind": "text",
    "label": {
      "en": "No label",
      "zh": "否标签"
    },
    "defaultValue": "Fix input"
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
    filename: "omnitools-mermaid-flowchart-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
