import { createGeneratorRunner } from "../_shared/auto/generator";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "length",
    "kind": "number",
    "label": {
      "en": "Length",
      "zh": "长度"
    },
    "defaultValue": 24,
    "min": 1,
    "max": 512,
    "step": 1
  },
  {
    "id": "alphabet",
    "kind": "text",
    "label": {
      "en": "Character alphabet",
      "zh": "字符集"
    },
    "defaultValue": "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789"
  }
];
const runner = createGeneratorRunner("random-string");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-custom-random-string.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
  regenerate: true,
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
