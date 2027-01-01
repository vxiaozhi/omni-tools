import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "age",
    "kind": "number",
    "label": {
      "en": "Age",
      "zh": "年龄"
    },
    "defaultValue": 30,
    "min": 1,
    "max": 120,
    "step": 1
  },
  {
    "id": "resting",
    "kind": "number",
    "label": {
      "en": "Resting heart rate",
      "zh": "静息心率"
    },
    "defaultValue": 60,
    "min": 20,
    "max": 150,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Zone 2 lower",
        "zh": "2 区下限"
      },
      "expression": "(208-0.7*age)*0.6",
      "suffix": "bpm"
    },
    {
      "label": {
        "en": "Zone 2 upper",
        "zh": "2 区上限"
      },
      "expression": "(208-0.7*age)*0.7",
      "suffix": "bpm"
    },
    {
      "label": {
        "en": "Zone 3 lower",
        "zh": "3 区下限"
      },
      "expression": "(208-0.7*age)*0.7",
      "suffix": "bpm"
    },
    {
      "label": {
        "en": "Zone 3 upper",
        "zh": "3 区上限"
      },
      "expression": "(208-0.7*age)*0.8",
      "suffix": "bpm"
    },
    {
      "label": {
        "en": "Zone 4 lower",
        "zh": "4 区下限"
      },
      "expression": "(208-0.7*age)*0.8",
      "suffix": "bpm"
    },
    {
      "label": {
        "en": "Zone 4 upper",
        "zh": "4 区上限"
      },
      "expression": "(208-0.7*age)*0.9",
      "suffix": "bpm"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-heart-rate-zones-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
