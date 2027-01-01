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
    "defaultValue": "Create an image prompt for a {{style}} illustration.\n\nSubject: {{subject}}\nSetting: {{setting}}\nComposition: {{composition}}\nLighting: {{lighting}}\nPalette: {{palette}}\nConstraints: {{constraints}}\n\nReturn a concise positive prompt and a negative prompt."
  },
  {
    "id": "style",
    "kind": "text",
    "label": {
      "en": "Style",
      "zh": "风格"
    },
    "defaultValue": "clean editorial vector"
  },
  {
    "id": "subject",
    "kind": "text",
    "label": {
      "en": "Subject",
      "zh": "主体"
    },
    "defaultValue": "a collection of browser tool icons"
  },
  {
    "id": "setting",
    "kind": "text",
    "label": {
      "en": "Setting",
      "zh": "场景"
    },
    "defaultValue": "minimal workspace"
  },
  {
    "id": "composition",
    "kind": "text",
    "label": {
      "en": "Composition",
      "zh": "构图"
    },
    "defaultValue": "balanced wide banner"
  },
  {
    "id": "lighting",
    "kind": "text",
    "label": {
      "en": "Lighting",
      "zh": "光线"
    },
    "defaultValue": "soft daylight"
  },
  {
    "id": "palette",
    "kind": "text",
    "label": {
      "en": "Palette",
      "zh": "配色"
    },
    "defaultValue": "blue, violet, warm white"
  },
  {
    "id": "constraints",
    "kind": "text",
    "label": {
      "en": "Constraints",
      "zh": "约束"
    },
    "defaultValue": "no text, no logos"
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
    filename: "omnitools-image-prompt-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
