import { createDataRunner } from "../_shared/auto/data";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Input",
      "zh": "输入"
    },
    "defaultValue": "{\"users\":[{\"name\":\"Alex\"},{\"name\":\"Sam\"}]}"
  },
  {
    "id": "path",
    "kind": "text",
    "label": {
      "en": "JSON Pointer",
      "zh": "JSON Pointer"
    },
    "defaultValue": "/users/0/name"
  }
];
const runner = createDataRunner("json-pointer");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-json-pointer-lookup.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
