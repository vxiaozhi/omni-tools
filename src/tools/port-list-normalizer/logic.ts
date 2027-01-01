import { createNetworkRunner } from "../_shared/auto/network";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Ports and ranges",
      "zh": "端口和范围"
    },
    "defaultValue": "443, 80, 8000-8002, 80"
  }
];
const runner = createNetworkRunner("port-list-sort");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-port-list-normalizer.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
