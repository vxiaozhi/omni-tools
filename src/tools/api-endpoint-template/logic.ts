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
    "defaultValue": "### {{method}} {{path}}\n\n{{summary}}\n\n**Request**\n\n```json\n{{request}}\n```\n\n**Response**\n\n```json\n{{response}}\n```"
  },
  {
    "id": "method",
    "kind": "select",
    "label": {
      "en": "Method",
      "zh": "方法"
    },
    "defaultValue": "GET",
    "options": [
      {
        "value": "GET",
        "label": {
          "en": "GET",
          "zh": "GET"
        }
      },
      {
        "value": "POST",
        "label": {
          "en": "POST",
          "zh": "POST"
        }
      },
      {
        "value": "PUT",
        "label": {
          "en": "PUT",
          "zh": "PUT"
        }
      },
      {
        "value": "DELETE",
        "label": {
          "en": "DELETE",
          "zh": "DELETE"
        }
      }
    ]
  },
  {
    "id": "path",
    "kind": "text",
    "label": {
      "en": "Path",
      "zh": "路径"
    },
    "defaultValue": "/api/items"
  },
  {
    "id": "summary",
    "kind": "text",
    "label": {
      "en": "Summary",
      "zh": "摘要"
    },
    "defaultValue": "List available items."
  },
  {
    "id": "request",
    "kind": "textarea",
    "label": {
      "en": "Request example",
      "zh": "请求示例"
    },
    "defaultValue": "{}"
  },
  {
    "id": "response",
    "kind": "textarea",
    "label": {
      "en": "Response example",
      "zh": "响应示例"
    },
    "defaultValue": "{\"items\":[]}"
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
    filename: "omnitools-api-endpoint-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
