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
    "defaultValue": "curl -X {{method}} \\\n  -H \"Content-Type: {{contentType}}\" \\\n  -H \"Authorization: Bearer {{token}}\" \\\n  --data '{{body}}' \\\n  \"{{url}}\""
  },
  {
    "id": "method",
    "kind": "select",
    "label": {
      "en": "Method",
      "zh": "方法"
    },
    "defaultValue": "POST",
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
        "value": "PATCH",
        "label": {
          "en": "PATCH",
          "zh": "PATCH"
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
    "id": "url",
    "kind": "text",
    "label": {
      "en": "URL",
      "zh": "URL"
    },
    "defaultValue": "https://api.example.com/items"
  },
  {
    "id": "contentType",
    "kind": "text",
    "label": {
      "en": "Content type",
      "zh": "内容类型"
    },
    "defaultValue": "application/json"
  },
  {
    "id": "token",
    "kind": "text",
    "label": {
      "en": "Token",
      "zh": "令牌"
    },
    "defaultValue": "YOUR_TOKEN"
  },
  {
    "id": "body",
    "kind": "textarea",
    "label": {
      "en": "Body",
      "zh": "请求体"
    },
    "defaultValue": "{\"name\":\"example\"}"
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
    filename: "omnitools-curl-command-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
