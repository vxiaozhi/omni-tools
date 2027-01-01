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
    "defaultValue": 20,
    "min": 4,
    "max": 256,
    "step": 1
  },
  {
    "id": "lower",
    "kind": "checkbox",
    "label": {
      "en": "Lowercase letters",
      "zh": "小写字母"
    },
    "defaultValue": true
  },
  {
    "id": "upper",
    "kind": "checkbox",
    "label": {
      "en": "Uppercase letters",
      "zh": "大写字母"
    },
    "defaultValue": true
  },
  {
    "id": "numbers",
    "kind": "checkbox",
    "label": {
      "en": "Numbers",
      "zh": "数字"
    },
    "defaultValue": true
  },
  {
    "id": "symbols",
    "kind": "checkbox",
    "label": {
      "en": "Symbols",
      "zh": "符号"
    },
    "defaultValue": true
  }
];
const runner = createGeneratorRunner("password");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-password-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
  regenerate: true,
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
