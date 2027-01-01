import { createNetworkRunner } from "../_shared/auto/network";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "prefix",
    "kind": "number",
    "label": {
      "en": "Prefix length",
      "zh": "前缀长度"
    },
    "defaultValue": 24,
    "min": 0,
    "max": 32,
    "step": 1
  }
];
const runner = createNetworkRunner("subnet-mask");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-subnet-mask-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
