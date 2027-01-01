import { createCodecRunner } from "../_shared/auto/codec";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Text to encode",
      "zh": "待编码文本"
    },
    "defaultValue": "<div class=\"local\">&</div>"
  }
];
const runner = createCodecRunner("html-encode");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-html-entity-encoder.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
