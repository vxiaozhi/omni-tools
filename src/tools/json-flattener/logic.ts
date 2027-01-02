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
    "defaultValue": "{\"user\":{\"name\":\"Alex\",\"roles\":[\"admin\",\"editor\"]}}"
  }
];
const runner = createDataRunner("json-flatten");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-json-flattener.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
