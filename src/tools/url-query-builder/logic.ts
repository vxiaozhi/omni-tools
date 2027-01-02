import { createNetworkRunner } from "../_shared/auto/network";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "base",
    "kind": "text",
    "label": {
      "en": "Base URL",
      "zh": "基础 URL"
    },
    "defaultValue": "https://example.com/search?old=1"
  },
  {
    "id": "params",
    "kind": "textarea",
    "label": {
      "en": "Parameters",
      "zh": "参数"
    },
    "defaultValue": "q=local tools\npage=2\ntag=private"
  }
];
const runner = createNetworkRunner("url-query-builder");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-url-query-builder.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
