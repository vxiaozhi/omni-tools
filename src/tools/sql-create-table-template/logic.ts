import { createTextRunner } from "../_shared/auto/text";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Template",
      "zh": "模板"
    },
    "defaultValue": "CREATE TABLE {{table}} (\n  id BIGSERIAL PRIMARY KEY,\n  {{columns}}\n);"
  },
  {
    "id": "table",
    "kind": "text",
    "label": {
      "en": "Table name",
      "zh": "表名"
    },
    "defaultValue": "items"
  },
  {
    "id": "columns",
    "kind": "textarea",
    "label": {
      "en": "Columns",
      "zh": "字段"
    },
    "defaultValue": "name TEXT NOT NULL,\n  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()"
  }
];
const config = {
  "operation": "template"
};
const runner = createTextRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-sql-create-table-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
