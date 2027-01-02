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
  },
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
    "id": "sex",
    "kind": "select",
    "label": {
      "en": "Formula sex",
      "zh": "公式性别"
    },
    "defaultValue": "1",
    "options": [
      {
        "value": "1",
        "label": {
          "en": "Male",
          "zh": "男性"
        }
      },
      {
        "value": "0",
        "label": {
          "en": "Female",
          "zh": "女性"
        }
      }
    ]
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Basal metabolic rate",
        "zh": "基础代谢率"
      },
      "expression": "if(sex==1,10*weight+6.25*height-5*age+5,10*weight+6.25*height-5*age-161)",
      "suffix": "kcal/day"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-bmr-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
