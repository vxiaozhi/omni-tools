import { createDataRunner } from "../_shared/auto/data";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "CSV input",
      "zh": "CSV 输入"
    },
    "defaultValue": "name,port\nalpha,8080\nbeta,8081"
  }
];
const runner = createDataRunner("csv-stats");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-configuration-csv-statistics.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
