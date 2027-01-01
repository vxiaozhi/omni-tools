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
    "defaultValue": "FROM {{base}}\nWORKDIR /app\nCOPY . .\nRUN {{install}}\nEXPOSE {{port}}\nCMD {{start}}"
  },
  {
    "id": "base",
    "kind": "text",
    "label": {
      "en": "Base image",
      "zh": "基础镜像"
    },
    "defaultValue": "node:22-alpine"
  },
  {
    "id": "install",
    "kind": "text",
    "label": {
      "en": "Install command",
      "zh": "安装命令"
    },
    "defaultValue": "npm ci"
  },
  {
    "id": "port",
    "kind": "number",
    "label": {
      "en": "Expose port",
      "zh": "暴露端口"
    },
    "defaultValue": 3000,
    "min": 1,
    "max": 65535,
    "step": 1
  },
  {
    "id": "start",
    "kind": "text",
    "label": {
      "en": "Start command",
      "zh": "启动命令"
    },
    "defaultValue": "[\"npm\",\"start\"]"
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
    filename: "omnitools-dockerfile-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
