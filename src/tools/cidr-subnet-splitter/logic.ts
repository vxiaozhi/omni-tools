import { createNetworkRunner } from "../_shared/auto/network";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "cidr",
    "kind": "text",
    "label": {
      "en": "IPv4 CIDR",
      "zh": "IPv4 CIDR"
    },
    "defaultValue": "10.0.0.0/24"
  },
  {
    "id": "prefix",
    "kind": "number",
    "label": {
      "en": "New prefix",
      "zh": "新前缀"
    },
    "defaultValue": 26,
    "min": 1,
    "max": 32,
    "step": 1
  }
];
const runner = createNetworkRunner("cidr-split");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-cidr-subnet-splitter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
