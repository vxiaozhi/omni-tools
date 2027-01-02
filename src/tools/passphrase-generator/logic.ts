import { createGeneratorRunner } from "../_shared/auto/generator";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "count",
    "kind": "number",
    "label": {
      "en": "Words",
      "zh": "词数"
    },
    "defaultValue": 5,
    "min": 3,
    "max": 16,
    "step": 1
  },
  {
    "id": "separator",
    "kind": "text",
    "label": {
      "en": "Separator",
      "zh": "分隔符"
    },
    "defaultValue": "-"
  },
  {
    "id": "capitalize",
    "kind": "checkbox",
    "label": {
      "en": "Capitalize first word",
      "zh": "首词首字母大写"
    },
    "defaultValue": true
  },
  {
    "id": "number",
    "kind": "checkbox",
    "label": {
      "en": "Append a number",
      "zh": "追加数字"
    },
    "defaultValue": true
  }
];
const runner = createGeneratorRunner("passphrase");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-passphrase-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
  regenerate: true,
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
