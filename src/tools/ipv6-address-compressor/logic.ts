import { createNetworkRunner } from "../_shared/auto/network";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "text",
    "label": {
      "en": "IPv6 address",
      "zh": "IPv6 地址"
    },
    "defaultValue": "2001:0db8:0000:0000:0000:0000:0000:0001"
  }
];
const runner = createNetworkRunner("ipv6-compress");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-ipv6-address-compressor.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
