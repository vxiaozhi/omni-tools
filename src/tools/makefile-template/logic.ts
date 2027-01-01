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
    "defaultValue": ".PHONY: check build\n\ncheck:\n\t{{check}}\n\nbuild:\n\t{{build}}"
  },
  {
    "id": "check",
    "kind": "text",
    "label": {
      "en": "Check command",
      "zh": "检查命令"
    },
    "defaultValue": "npm test"
  },
  {
    "id": "build",
    "kind": "text",
    "label": {
      "en": "Build command",
      "zh": "构建命令"
    },
    "defaultValue": "npm run build"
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
    filename: "omnitools-makefile-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
