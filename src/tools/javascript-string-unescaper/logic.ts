import { createCodecRunner } from "../_shared/auto/codec";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Escaped input",
      "zh": "转义输入"
    },
    "defaultValue": "Hello \\\"world\\\"\\nPath: C:\\\\tools"
  }
];
const runner = createCodecRunner("js-unescape");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-javascript-string-unescaper.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
