import { createDataRunner } from "../_shared/auto/data";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Dotenv input",
      "zh": "Dotenv 输入"
    },
    "defaultValue": "# Local values\nAPP_ENV=development\nPORT=8080\nAPP_NAME=\"OmniTools\""
  }
];
const runner = createDataRunner("dotenv-json");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-dotenv-key-viewer.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
