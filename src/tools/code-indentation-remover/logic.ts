import { createTextRunner } from "../_shared/auto/text";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Input",
      "zh": "输入"
    },
    "defaultValue": "    const value = 1;\n    return value;"
  },
  {
    "id": "count",
    "kind": "number",
    "label": {
      "en": "Spaces to remove",
      "zh": "移除空格数"
    },
    "defaultValue": 4,
    "min": 1,
    "max": 16,
    "step": 1
  }
];
const config = {
  "operation": "unindent"
};
const runner = createTextRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-code-indentation-remover.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
