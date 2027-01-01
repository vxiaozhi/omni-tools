import { createSecurityRunner } from "../_shared/auto/security";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Input",
      "zh": "输入"
    },
    "defaultValue": "ATTACK AT DAWN"
  },
  {
    "id": "key",
    "kind": "text",
    "label": {
      "en": "Key",
      "zh": "密钥"
    },
    "defaultValue": "LOCAL"
  },
  {
    "id": "mode",
    "kind": "select",
    "label": {
      "en": "Mode",
      "zh": "模式"
    },
    "defaultValue": "encode",
    "options": [
      {
        "value": "encode",
        "label": {
          "en": "Encode",
          "zh": "编码"
        }
      },
      {
        "value": "decode",
        "label": {
          "en": "Decode",
          "zh": "解码"
        }
      }
    ]
  }
];
const runner = createSecurityRunner("vigenere");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-vigenere-cipher.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Security result", zh: "安全结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
