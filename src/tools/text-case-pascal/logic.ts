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
    "defaultValue": "Hello local tools world"
  },
  {
    "id": "mode",
    "kind": "select",
    "label": {
      "en": "Conversion",
      "zh": "转换方式"
    },
    "defaultValue": "pascal",
    "options": [
      {
        "value": "pascal",
        "label": {
          "en": "pascal",
          "zh": "pascal"
        }
      }
    ]
  }
];
const config = {
  "operation": "case"
};
const runner = createTextRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-text-case-pascal.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
