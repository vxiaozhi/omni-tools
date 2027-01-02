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
    "defaultValue": "As a {{role}}, I want {{capability}}, so that {{benefit}}.\n\n### Acceptance criteria\n- Given {{given}}, when {{when}}, then {{then}}.\n- Given an invalid input, the tool shows a clear local error."
  },
  {
    "id": "role",
    "kind": "text",
    "label": {
      "en": "Role",
      "zh": "角色"
    },
    "defaultValue": "browser user"
  },
  {
    "id": "capability",
    "kind": "text",
    "label": {
      "en": "Capability",
      "zh": "能力"
    },
    "defaultValue": "convert values privately"
  },
  {
    "id": "benefit",
    "kind": "text",
    "label": {
      "en": "Benefit",
      "zh": "价值"
    },
    "defaultValue": "my data stays local"
  },
  {
    "id": "given",
    "kind": "text",
    "label": {
      "en": "Given",
      "zh": "前置条件"
    },
    "defaultValue": "the tool is open"
  },
  {
    "id": "when",
    "kind": "text",
    "label": {
      "en": "When",
      "zh": "操作"
    },
    "defaultValue": "I enter a valid value"
  },
  {
    "id": "then",
    "kind": "text",
    "label": {
      "en": "Then",
      "zh": "结果"
    },
    "defaultValue": "the result appears immediately"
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
    filename: "omnitools-user-story-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
