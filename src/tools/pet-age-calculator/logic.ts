import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "age",
    "kind": "number",
    "label": {
      "en": "Dog age (years)",
      "zh": "狗狗年龄（年）"
    },
    "defaultValue": 5,
    "min": 0,
    "max": 30,
    "step": 0.1
  },
  {
    "id": "size",
    "kind": "select",
    "label": {
      "en": "Adult size",
      "zh": "成年体型"
    },
    "defaultValue": "1",
    "options": [
      {
        "value": "0",
        "label": {
          "en": "Small",
          "zh": "小型"
        }
      },
      {
        "value": "1",
        "label": {
          "en": "Medium",
          "zh": "中型"
        }
      },
      {
        "value": "2",
        "label": {
          "en": "Large",
          "zh": "大型"
        }
      }
    ]
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Human age equivalent",
        "zh": "人类年龄等值"
      },
      "expression": "if(size==0,16+age*4,if(size==1,16+age*5,16+age*6))",
      "suffix": "years"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-pet-age-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
