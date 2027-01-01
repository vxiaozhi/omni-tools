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
    "defaultValue": "Contact alex@example.com and sam@example.com"
  }
];
const runner = createSecurityRunner("email-redact");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-email-address-redactor.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Security result", zh: "安全结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
