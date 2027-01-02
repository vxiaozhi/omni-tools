import { createNetworkRunner } from "../_shared/auto/network";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "cidr1",
    "kind": "text",
    "label": {
      "en": "Container CIDR",
      "zh": "外层 CIDR"
    },
    "defaultValue": "10.0.0.0/16"
  },
  {
    "id": "cidr2",
    "kind": "text",
    "label": {
      "en": "Candidate CIDR",
      "zh": "候选 CIDR"
    },
    "defaultValue": "10.0.2.0/24"
  }
];
const runner = createNetworkRunner("cidr-contains");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-cidr-containment-checker.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
