import { createNetworkRunner } from "../_shared/auto/network";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "cidr",
    "kind": "text",
    "label": {
      "en": "IPv6 CIDR",
      "zh": "IPv6 CIDR"
    },
    "defaultValue": "2001:db8::1/64"
  }
];
const runner = createNetworkRunner("ipv6-subnet");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-ipv6-subnet-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
