import { createGeneratorRunner } from "../_shared/auto/generator";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "count",
    "kind": "number",
    "label": {
      "en": "Dice",
      "zh": "骰子数"
    },
    "defaultValue": 2,
    "min": 1,
    "max": 10,
    "step": 1
  },
  {
    "id": "sides",
    "kind": "number",
    "label": {
      "en": "Sides",
      "zh": "面数"
    },
    "defaultValue": 6,
    "min": 2,
    "max": 100,
    "step": 1
  }
];
const runner = createGeneratorRunner("dice");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-dice-roller-fun.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
  regenerate: true,
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
