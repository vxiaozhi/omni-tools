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
    "defaultValue": "79927398713"
  }
];
const runner = createSecurityRunner("luhn-validate");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-luhn-number-validator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Security result", zh: "安全结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
