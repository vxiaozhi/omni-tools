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
    "defaultValue": "# {{date}}\n\n## Top outcomes\n1. {{outcome1}}\n2. {{outcome2}}\n3. {{outcome3}}\n\n## Time blocks\n- Morning: {{morning}}\n- Afternoon: {{afternoon}}\n\n## End-of-day check\n- [ ] Record decisions\n- [ ] Capture follow-ups"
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
    "id": "outcome1",
    "kind": "text",
    "label": {
      "en": "Outcome 1",
      "zh": "成果 1"
    },
    "defaultValue": "Finish the primary task"
  },
  {
    "id": "outcome2",
    "kind": "text",
    "label": {
      "en": "Outcome 2",
      "zh": "成果 2"
    },
    "defaultValue": "Review incoming work"
  },
  {
    "id": "outcome3",
    "kind": "text",
    "label": {
      "en": "Outcome 3",
      "zh": "成果 3"
    },
    "defaultValue": "Document the outcome"
  },
  {
    "id": "morning",
    "kind": "text",
    "label": {
      "en": "Morning focus",
      "zh": "上午重点"
    },
    "defaultValue": "Deep work"
  },
  {
    "id": "afternoon",
    "kind": "text",
    "label": {
      "en": "Afternoon focus",
      "zh": "下午重点"
    },
    "defaultValue": "Review and coordination"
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
    filename: "omnitools-daily-planner-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
