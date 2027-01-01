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
    "defaultValue": "## Wins\n- {{win}}\n\n## Metrics\n- {{metric}}\n\n## Blockers\n- {{blocker}}\n\n## Next week\n- [ ] {{next}}"
  },
  {
    "id": "win",
    "kind": "text",
    "label": {
      "en": "Win",
      "zh": "本周成果"
    },
    "defaultValue": "Delivered the planned milestone"
  },
  {
    "id": "metric",
    "kind": "text",
    "label": {
      "en": "Metric",
      "zh": "指标"
    },
    "defaultValue": "85% completion"
  },
  {
    "id": "blocker",
    "kind": "text",
    "label": {
      "en": "Blocker",
      "zh": "阻碍"
    },
    "defaultValue": "Waiting for feedback"
  },
  {
    "id": "next",
    "kind": "text",
    "label": {
      "en": "Next priority",
      "zh": "下周重点"
    },
    "defaultValue": "Resolve the top blocker"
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
    filename: "omnitools-weekly-review-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
