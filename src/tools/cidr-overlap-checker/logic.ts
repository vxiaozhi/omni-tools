import { createNetworkRunner } from "../_shared/auto/network";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "cidr1",
    "kind": "text",
    "label": {
      "en": "First CIDR",
      "zh": "第一个 CIDR"
    },
    "defaultValue": "10.0.0.0/24"
  },
  {
    "id": "cidr2",
    "kind": "text",
    "label": {
      "en": "Second CIDR",
      "zh": "第二个 CIDR"
    },
    "defaultValue": "10.0.0.128/25"
  }
];
const runner = createNetworkRunner("cidr-overlap");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-cidr-overlap-checker.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
