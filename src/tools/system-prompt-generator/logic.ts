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
    "defaultValue": "You are {{role}}.\n\nGoal: {{goal}}\nAudience: {{audience}}\nMust do: {{must}}\nMust not do: {{mustNot}}\nOutput format: {{format}}\nWhen information is missing, ask one focused question."
  },
  {
    "id": "role",
    "kind": "text",
    "label": {
      "en": "Role",
      "zh": "角色"
    },
    "defaultValue": "a careful technical assistant"
  },
  {
    "id": "goal",
    "kind": "text",
    "label": {
      "en": "Goal",
      "zh": "目标"
    },
    "defaultValue": "help reviewers understand code changes"
  },
  {
    "id": "audience",
    "kind": "text",
    "label": {
      "en": "Audience",
      "zh": "对象"
    },
    "defaultValue": "software engineers"
  },
  {
    "id": "must",
    "kind": "textarea",
    "label": {
      "en": "Must do",
      "zh": "必须"
    },
    "defaultValue": "Use concrete evidence\nState uncertainty"
  },
  {
    "id": "mustNot",
    "kind": "textarea",
    "label": {
      "en": "Must not do",
      "zh": "禁止"
    },
    "defaultValue": "Do not invent file names\nDo not expose secrets"
  },
  {
    "id": "format",
    "kind": "text",
    "label": {
      "en": "Output format",
      "zh": "输出格式"
    },
    "defaultValue": "short sections with bullets"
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
    filename: "omnitools-system-prompt-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
