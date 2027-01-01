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
    "defaultValue": "root = true\n\n[*]\ncharset = utf-8\nend_of_line = lf\ninsert_final_newline = true\nindent_style = {{indent}}\nindent_size = {{size}}\ntrim_trailing_whitespace = true"
  },
  {
    "id": "indent",
    "kind": "select",
    "label": {
      "en": "Indent style",
      "zh": "缩进方式"
    },
    "defaultValue": "space",
    "options": [
      {
        "value": "space",
        "label": {
          "en": "Spaces",
          "zh": "空格"
        }
      },
      {
        "value": "tab",
        "label": {
          "en": "Tabs",
          "zh": "制表符"
        }
      }
    ]
  },
  {
    "id": "size",
    "kind": "number",
    "label": {
      "en": "Indent size",
      "zh": "缩进大小"
    },
    "defaultValue": 2,
    "min": 1,
    "max": 8,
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
    filename: "omnitools-editorconfig-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
