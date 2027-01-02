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
    "defaultValue": "## Review focus\n\n- [ ] {{check1}}\n- [ ] {{check2}}\n- [ ] {{check3}}\n- [ ] Regression risk considered for {{riskArea}}\n- [ ] Verification commands match the changed surface"
  },
  {
    "id": "check1",
    "kind": "text",
    "label": {
      "en": "Check 1",
      "zh": "检查 1"
    },
    "defaultValue": "Behavior matches the issue"
  },
  {
    "id": "check2",
    "kind": "text",
    "label": {
      "en": "Check 2",
      "zh": "检查 2"
    },
    "defaultValue": "Tests cover edge cases"
  },
  {
    "id": "check3",
    "kind": "text",
    "label": {
      "en": "Check 3",
      "zh": "检查 3"
    },
    "defaultValue": "Security and privacy boundaries remain intact"
  },
  {
    "id": "riskArea",
    "kind": "text",
    "label": {
      "en": "Risk area",
      "zh": "风险区域"
    },
    "defaultValue": "shared UI"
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
    filename: "omnitools-pull-request-review-checklist.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
