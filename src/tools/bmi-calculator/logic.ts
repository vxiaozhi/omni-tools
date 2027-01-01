import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "weight",
    "kind": "number",
    "label": {
      "en": "Weight (kg)",
      "zh": "体重（kg）"
    },
    "defaultValue": 70,
    "min": 1,
    "max": 500,
    "step": 0.1
  },
  {
    "id": "height",
    "kind": "number",
    "label": {
      "en": "Height (cm)",
      "zh": "身高（cm）"
    },
    "defaultValue": 175,
    "min": 50,
    "max": 300,
    "step": 0.1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Body mass index",
        "zh": "身体质量指数"
      },
      "expression": "weight/(height/100)^2"
    },
    {
      "label": {
        "en": "Weight at BMI 22",
        "zh": "BMI 22 对应体重"
      },
      "expression": "22*(height/100)^2",
      "suffix": "kg"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-bmi-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
