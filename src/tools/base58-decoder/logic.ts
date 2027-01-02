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
    "defaultValue": "21e2kkJ9Bxw9L"
  }
];
const runner = createCodecRunner("base58-decode");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-base58-decoder.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
