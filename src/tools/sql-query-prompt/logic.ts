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
    "defaultValue": "Write a {{dialect}} query.\n\nSchema:\n{{schema}}\n\nGoal: {{goal}}\nConstraints: {{constraints}}\n\nExplain assumptions and include an index recommendation when useful."
  },
  {
    "id": "dialect",
    "kind": "text",
    "label": {
      "en": "SQL dialect",
      "zh": "SQL 方言"
    },
    "defaultValue": "PostgreSQL"
  },
  {
    "id": "schema",
    "kind": "textarea",
    "label": {
      "en": "Schema",
      "zh": "表结构"
    },
    "defaultValue": "users(id, email, created_at)\norders(id, user_id, total_cents, created_at)"
  },
  {
    "id": "goal",
    "kind": "textarea",
    "label": {
      "en": "Goal",
      "zh": "目标"
    },
    "defaultValue": "Find users with no orders in the last 30 days."
  },
  {
    "id": "constraints",
    "kind": "text",
    "label": {
      "en": "Constraints",
      "zh": "约束"
    },
    "defaultValue": "Read-only query; avoid SELECT *"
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
    filename: "omnitools-sql-query-prompt.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
