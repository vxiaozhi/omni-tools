import { createDataRunner } from "../_shared/auto/data";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "INI input",
      "zh": "INI 输入"
    },
    "defaultValue": "[server]\nhost = localhost\nport = 8080"
  }
];
const runner = createDataRunner("ini-json");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-ini-to-json-developer.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
