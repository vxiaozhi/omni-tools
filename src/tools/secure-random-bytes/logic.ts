import { createGeneratorRunner } from "../_shared/auto/generator";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "length",
    "kind": "number",
    "label": {
      "en": "Bytes",
      "zh": "字节数"
    },
    "defaultValue": 16,
    "min": 1,
    "max": 1024,
    "step": 1
  },
  {
    "id": "mode",
    "kind": "select",
    "label": {
      "en": "Output format",
      "zh": "输出格式"
    },
    "defaultValue": "hex",
    "options": [
      {
        "value": "hex",
        "label": {
          "en": "Hex",
          "zh": "十六进制"
        }
      },
      {
        "value": "base64",
        "label": {
          "en": "Base64",
          "zh": "Base64"
        }
      }
    ]
  }
];
const runner = createGeneratorRunner("random-bytes");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-secure-random-bytes.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
  regenerate: true,
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
