import { createGeneratorRunner } from "../_shared/auto/generator";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Answers",
      "zh": "答案"
    },
    "defaultValue": "Yes\nNo\nMaybe\nAsk again later\nDefinitely\nVery unlikely"
  }
];
const runner = createGeneratorRunner("random-choice");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-magic-eight-ball.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
  regenerate: true,
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
