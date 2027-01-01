import { createGeneratorRunner } from "../_shared/auto/generator";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "suffix",
    "kind": "checkbox",
    "label": {
      "en": "Include Inc.",
      "zh": "包含 Inc."
    },
    "defaultValue": false
  }
];
const runner = createGeneratorRunner("fake-company");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-fake-company-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
  regenerate: true,
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
