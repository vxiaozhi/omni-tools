import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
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
    "id": "waist",
    "kind": "number",
    "label": {
      "en": "Waist circumference (cm)",
      "zh": "腰围（cm）"
    },
    "defaultValue": 85,
    "min": 30,
    "max": 300,
    "step": 0.1
  },
  {
    "id": "neck",
    "kind": "number",
    "label": {
      "en": "Neck circumference (cm)",
      "zh": "颈围（cm）"
    },
    "defaultValue": 38,
    "min": 20,
    "max": 200,
    "step": 0.1
  },
  {
    "id": "hip",
    "kind": "number",
    "label": {
      "en": "Hip circumference (cm, women)",
      "zh": "臀围（cm，女性）"
    },
    "defaultValue": 95,
    "min": 30,
    "max": 300,
    "step": 0.1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Estimated body fat",
        "zh": "估算体脂率"
      },
      "expression": "if(sex==1,495/(1.0324-0.19077*log(waist-neck)+0.15456*log(height))-450,495/(1.29579-0.35004*log(waist+hip-neck)+0.22100*log(height))-450)",
      "suffix": "%"
    }
  ],
  "validations": [
    {
      "expression": "waist > neck",
      "error": {
        "en": "Waist must be larger than neck",
        "zh": "腰围必须大于颈围"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-navy-body-fat-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
