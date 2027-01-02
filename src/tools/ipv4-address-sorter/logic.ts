import { createNetworkRunner } from "../_shared/auto/network";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "IPv4 addresses",
      "zh": "IPv4 地址列表"
    },
    "defaultValue": "192.168.1.10\n10.0.0.2\n172.16.0.1\n192.168.1.2"
  }
];
const runner = createNetworkRunner("ipv4-sort");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-ipv4-address-sorter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
