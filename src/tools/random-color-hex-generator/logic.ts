import { createGeneratorRunner } from "../_shared/auto/generator";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "length",
    "kind": "number",
    "label": {
      "en": "Hex digits",
      "zh": "十六进制位数"
    },
    "defaultValue": 6,
    "min": 3,
    "max": 8,
    "step": 1
  },
  {
    "id": "alphabet",
    "kind": "text",
    "label": {
      "en": "Hex alphabet",
      "zh": "十六进制字符集"
    },
    "defaultValue": "0123456789abcdef"
  }
];
const runner = createGeneratorRunner("random-string");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-random-color-hex-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
  regenerate: true,
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
