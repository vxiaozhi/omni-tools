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
    "defaultValue": "{\"id\":1,\"name\":\"alpha\"}\n{\"id\":2,\"name\":\"beta\"}"
  }
];
const runner = createDataRunner("jsonl-json");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-jsonl-json-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
