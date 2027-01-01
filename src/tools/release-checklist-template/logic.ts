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
    "defaultValue": "## Release {{version}}\n\n- [ ] {{check1}}\n- [ ] {{check2}}\n- [ ] {{check3}}\n- [ ] Rollback target: {{rollback}}\n- [ ] Release notes are reviewed"
  },
  {
    "id": "version",
    "kind": "text",
    "label": {
      "en": "Version",
      "zh": "版本"
    },
    "defaultValue": "1.0.0"
  },
  {
    "id": "check1",
    "kind": "text",
    "label": {
      "en": "Check 1",
      "zh": "检查 1"
    },
    "defaultValue": "Tests pass"
  },
  {
    "id": "check2",
    "kind": "text",
    "label": {
      "en": "Check 2",
      "zh": "检查 2"
    },
    "defaultValue": "Artifact checksum matches"
  },
  {
    "id": "check3",
    "kind": "text",
    "label": {
      "en": "Check 3",
      "zh": "检查 3"
    },
    "defaultValue": "Smoke test passes"
  },
  {
    "id": "rollback",
    "kind": "text",
    "label": {
      "en": "Rollback target",
      "zh": "回滚目标"
    },
    "defaultValue": "previous immutable release"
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
    filename: "omnitools-release-checklist-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
