import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "height",
    "kind": "number",
    "label": {
      "en": "Height (cm)",
      "zh": "身高（cm）"
    },
    "defaultValue": 175,
    "min": 120,
    "max": 250,
    "step": 0.1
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
        "en": "Devine ideal weight",
        "zh": "Devine 理想体重"
      },
      "expression": "if(sex==1,50+2.3*(height/2.54-60),45.5+2.3*(height/2.54-60))",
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
    filename: "omnitools-ideal-weight-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
