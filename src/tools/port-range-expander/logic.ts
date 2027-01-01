import { createNetworkRunner } from "../_shared/auto/network";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "start",
    "kind": "number",
    "label": {
      "en": "Start port",
      "zh": "起始端口"
    },
    "defaultValue": 8000,
    "min": 1,
    "max": 65535,
    "step": 1
  },
  {
    "id": "end",
    "kind": "number",
    "label": {
      "en": "End port",
      "zh": "结束端口"
    },
    "defaultValue": 8010,
    "min": 1,
    "max": 65535,
    "step": 1
  }
];
const runner = createNetworkRunner("port-range-expand");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-port-range-expander.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
