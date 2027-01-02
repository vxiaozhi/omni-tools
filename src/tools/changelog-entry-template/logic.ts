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
    "defaultValue": "## {{version}} - {{date}}\n\n### Added\n\n- {{added}}\n\n### Changed\n\n- {{changed}}\n\n### Fixed\n\n- {{fixed}}"
  },
  {
    "id": "version",
    "kind": "text",
    "label": {
      "en": "Version",
      "zh": "版本"
    },
    "defaultValue": "1.1.0"
  },
  {
    "id": "date",
    "kind": "date",
    "label": {
      "en": "Date",
      "zh": "日期"
    },
    "defaultValue": "2027-01-01"
  },
  {
    "id": "added",
    "kind": "text",
    "label": {
      "en": "Added",
      "zh": "新增"
    },
    "defaultValue": "New browser-local utilities."
  },
  {
    "id": "changed",
    "kind": "text",
    "label": {
      "en": "Changed",
      "zh": "变更"
    },
    "defaultValue": "Improved keyboard navigation."
  },
  {
    "id": "fixed",
    "kind": "text",
    "label": {
      "en": "Fixed",
      "zh": "修复"
    },
    "defaultValue": "Corrected edge-case validation."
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
    filename: "omnitools-changelog-entry-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
