import { createTextRunner } from "../_shared/auto/text";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Text",
      "zh": "文本"
    },
    "defaultValue": "Contact dev@example.com, visit https://example.com and mention @local_tools."
  },
  {
    "id": "type",
    "kind": "select",
    "label": {
      "en": "Extraction type",
      "zh": "提取类型"
    },
    "defaultValue": "hashtag",
    "options": [
      {
        "value": "hashtag",
        "label": {
          "en": "hashtag",
          "zh": "hashtag"
        }
      }
    ]
  },
  {
    "id": "unique",
    "kind": "checkbox",
    "label": {
      "en": "Unique results only",
      "zh": "仅保留不重复项"
    },
    "defaultValue": false
  },
  {
    "id": "separator",
    "kind": "text",
    "label": {
      "en": "Line separator",
      "zh": "分隔符"
    },
    "defaultValue": "\n"
  }
];
const config = {
  "operation": "extract"
};
const runner = createTextRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-hashtag-extractor.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
