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
    "defaultValue": "# {{title}}\n\n**Attendees:** {{attendees}}\n\n## Discussion\n- {{point1}}\n- {{point2}}\n\n## Decisions\n- {{decision}}\n\n## Action items\n- [ ] {{action}} — {{owner}} — {{due}}"
  },
  {
    "id": "title",
    "kind": "text",
    "label": {
      "en": "Title",
      "zh": "标题"
    },
    "defaultValue": "Product sync"
  },
  {
    "id": "attendees",
    "kind": "text",
    "label": {
      "en": "Attendees",
      "zh": "参会人"
    },
    "defaultValue": "Alex, Sam"
  },
  {
    "id": "point1",
    "kind": "text",
    "label": {
      "en": "Discussion point 1",
      "zh": "讨论点 1"
    },
    "defaultValue": "Reviewed milestones"
  },
  {
    "id": "point2",
    "kind": "text",
    "label": {
      "en": "Discussion point 2",
      "zh": "讨论点 2"
    },
    "defaultValue": "Confirmed next steps"
  },
  {
    "id": "decision",
    "kind": "text",
    "label": {
      "en": "Decision",
      "zh": "决定"
    },
    "defaultValue": "Proceed with the selected approach"
  },
  {
    "id": "action",
    "kind": "text",
    "label": {
      "en": "Action",
      "zh": "行动"
    },
    "defaultValue": "Share the updated plan"
  },
  {
    "id": "owner",
    "kind": "text",
    "label": {
      "en": "Owner",
      "zh": "负责人"
    },
    "defaultValue": "Alex"
  },
  {
    "id": "due",
    "kind": "date",
    "label": {
      "en": "Due date",
      "zh": "截止日期"
    },
    "defaultValue": "2027-01-08"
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
    filename: "omnitools-meeting-notes-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
