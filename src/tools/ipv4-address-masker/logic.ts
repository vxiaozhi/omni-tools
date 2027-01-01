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
    "defaultValue": "Client 192.168.1.42 connected from 10.0.0.7"
  }
];
const runner = createSecurityRunner("ip-mask");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-ipv4-address-masker.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Security result", zh: "安全结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
