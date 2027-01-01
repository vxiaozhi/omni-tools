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
    "defaultValue": "## What went well\n- {{well1}}\n- {{well2}}\n\n## What should improve\n- {{improve1}}\n- {{improve2}}\n\n## Action items\n- [ ] {{action1}} — {{owner1}}\n- [ ] {{action2}} — {{owner2}}"
  },
  {
    "id": "well1",
    "kind": "text",
    "label": {
      "en": "What went well 1",
      "zh": "做得好 1"
    },
    "defaultValue": "Clear requirements"
  },
  {
    "id": "well2",
    "kind": "text",
    "label": {
      "en": "What went well 2",
      "zh": "做得好 2"
    },
    "defaultValue": "Fast feedback"
  },
  {
    "id": "improve1",
    "kind": "text",
    "label": {
      "en": "Improvement 1",
      "zh": "待改进 1"
    },
    "defaultValue": "Earlier risk checks"
  },
  {
    "id": "improve2",
    "kind": "text",
    "label": {
      "en": "Improvement 2",
      "zh": "待改进 2"
    },
    "defaultValue": "Smaller review batches"
  },
  {
    "id": "action1",
    "kind": "text",
    "label": {
      "en": "Action 1",
      "zh": "行动 1"
    },
    "defaultValue": "Add a review checklist"
  },
  {
    "id": "owner1",
    "kind": "text",
    "label": {
      "en": "Owner 1",
      "zh": "负责人 1"
    },
    "defaultValue": "Team"
  },
  {
    "id": "action2",
    "kind": "text",
    "label": {
      "en": "Action 2",
      "zh": "行动 2"
    },
    "defaultValue": "Confirm acceptance criteria"
  },
  {
    "id": "owner2",
    "kind": "text",
    "label": {
      "en": "Owner 2",
      "zh": "负责人 2"
    },
    "defaultValue": "Product"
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
    filename: "omnitools-retrospective-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
