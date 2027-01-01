import { createDataRunner } from "../_shared/auto/data";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Input",
      "zh": "输入"
    },
    "defaultValue": "name,score,team\nAlex,92,core\nSam,88,design"
  },
  {
    "id": "columns",
    "kind": "text",
    "label": {
      "en": "Columns",
      "zh": "列名"
    },
    "defaultValue": "name,score"
  }
];
const runner = createDataRunner("csv-select");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-csv-column-selector.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
