import { createGeneratorRunner } from "../_shared/auto/generator";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "length",
    "kind": "number",
    "label": {
      "en": "Characters",
      "zh": "字符数"
    },
    "defaultValue": 32,
    "min": 2,
    "max": 2048,
    "step": 1
  }
];
const runner = createGeneratorRunner("random-hex");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-random-hex-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
  regenerate: true,
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
