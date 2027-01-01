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
    "defaultValue": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
  }
];
const runner = createSecurityRunner("hash-identify");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-hash-format-identifier.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Security result", zh: "安全结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
