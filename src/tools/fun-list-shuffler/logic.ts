import { createGeneratorRunner } from "../_shared/auto/generator";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Items",
      "zh": "项目"
    },
    "defaultValue": "first\nsecond\nthird\nfourth"
  },
  {
    "id": "separator",
    "kind": "text",
    "label": {
      "en": "Separator",
      "zh": "分隔符"
    },
    "defaultValue": "\n"
  }
];
const runner = createGeneratorRunner("shuffle");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-fun-list-shuffler.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
  regenerate: true,
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
