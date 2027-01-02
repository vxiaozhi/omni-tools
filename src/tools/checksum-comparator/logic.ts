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
    "defaultValue": "e3b0c44298fc1c149afbf4c8996fb924"
  },
  {
    "id": "second",
    "kind": "text",
    "label": {
      "en": "Second checksum",
      "zh": "第二个校验值"
    },
    "defaultValue": "e3b0c44298fc1c149afbf4c8996fb924"
  }
];
const runner = createSecurityRunner("checksum-compare");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-checksum-comparator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Security result", zh: "安全结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
