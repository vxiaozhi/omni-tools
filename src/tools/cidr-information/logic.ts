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
  }
];
const runner = createNetworkRunner("cidr-info");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-cidr-information.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
