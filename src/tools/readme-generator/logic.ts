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
    "defaultValue": "# {{project}}\n\n{{description}}\n\n## Features\n\n- {{feature1}}\n- {{feature2}}\n\n## Installation\n\n```bash\n{{install}}\n```\n\n## License\n\n{{license}}"
  },
  {
    "id": "project",
    "kind": "text",
    "label": {
      "en": "Project name",
      "zh": "项目名称"
    },
    "defaultValue": "my-project"
  },
  {
    "id": "description",
    "kind": "textarea",
    "label": {
      "en": "Description",
      "zh": "项目描述"
    },
    "defaultValue": "A concise project description."
  },
  {
    "id": "feature1",
    "kind": "text",
    "label": {
      "en": "Feature 1",
      "zh": "功能 1"
    },
    "defaultValue": "Fast"
  },
  {
    "id": "feature2",
    "kind": "text",
    "label": {
      "en": "Feature 2",
      "zh": "功能 2"
    },
    "defaultValue": "Portable"
  },
  {
    "id": "install",
    "kind": "text",
    "label": {
      "en": "Install command",
      "zh": "安装命令"
    },
    "defaultValue": "npm install my-project"
  },
  {
    "id": "license",
    "kind": "text",
    "label": {
      "en": "License",
      "zh": "许可证"
    },
    "defaultValue": "MIT"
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
    filename: "omnitools-readme-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
