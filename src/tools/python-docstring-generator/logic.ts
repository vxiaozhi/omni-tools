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
    "defaultValue": "def {{name}}({{params}}):\n    \"\"\"{{summary}}\n\n    Args:\n{{args}}\n    Returns:\n        {{returns}}\n    \"\"\""
  },
  {
    "id": "name",
    "kind": "text",
    "label": {
      "en": "Function name",
      "zh": "函数名"
    },
    "defaultValue": "calculate"
  },
  {
    "id": "params",
    "kind": "text",
    "label": {
      "en": "Parameters",
      "zh": "参数列表"
    },
    "defaultValue": "value, factor"
  },
  {
    "id": "summary",
    "kind": "text",
    "label": {
      "en": "Summary",
      "zh": "摘要"
    },
    "defaultValue": "Calculate a scaled value."
  },
  {
    "id": "args",
    "kind": "text",
    "label": {
      "en": "Argument lines",
      "zh": "参数说明行"
    },
    "defaultValue": "        value: Input value.\\n        factor: Multiplication factor."
  },
  {
    "id": "returns",
    "kind": "text",
    "label": {
      "en": "Return description",
      "zh": "返回值说明"
    },
    "defaultValue": "The scaled value."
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
    filename: "omnitools-python-docstring-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
