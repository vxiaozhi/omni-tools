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
    "defaultValue": "const response = await {{api}}({{url}}, {\n  method: \"{{method}}\",\n  headers: { \"Content-Type\": \"{{contentType}}\" },\n  body: JSON.stringify({{body}})\n});\nif (!response.ok) throw new Error(`HTTP ${response.status}`);\nconst data = await response.json();"
  },
  {
    "id": "api",
    "kind": "text",
    "label": {
      "en": "Request function",
      "zh": "请求函数"
    },
    "defaultValue": "fetch"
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
        "value": "DELETE",
        "label": {
          "en": "DELETE",
          "zh": "DELETE"
        }
      }
    ]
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
    "id": "body",
    "kind": "text",
    "label": {
      "en": "Body",
      "zh": "请求体"
    },
    "defaultValue": "{ name: 'example' }"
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
    filename: "omnitools-fetch-request-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
