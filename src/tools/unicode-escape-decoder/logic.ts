import { createCodecRunner } from "../_shared/auto/codec";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Encoded input",
      "zh": "编码输入"
    },
    "defaultValue": "\\u004f\\u006d\\u006e\\u0069"
  }
];
const runner = createCodecRunner("unicode-unescape");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-unicode-escape-decoder.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
