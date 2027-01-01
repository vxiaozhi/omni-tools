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
    "defaultValue": "{\"user\":{\"name\":\"Alex\",\"roles\":[\"admin\"]},\"active\":true}"
  },
  {
    "id": "second",
    "kind": "textarea",
    "label": {
      "en": "Second JSON object",
      "zh": "第二个 JSON 对象"
    },
    "defaultValue": "{\"user\":{\"roles\":[\"editor\"]}}"
  }
];
const runner = createDataRunner("json-merge");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-json-deep-merge.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
