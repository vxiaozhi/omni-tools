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
    "id": "exercise",
    "kind": "number",
    "label": {
      "en": "Exercise (minutes)",
      "zh": "运动时长（分钟）"
    },
    "defaultValue": 30,
    "min": 0,
    "max": 600,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Estimated water",
        "zh": "估算饮水量"
      },
      "expression": "weight*0.033+exercise/30*0.35",
      "suffix": "L"
    },
    {
      "label": {
        "en": "Cups (250 mL)",
        "zh": "杯数（250 毫升）"
      },
      "expression": "(weight*0.033+exercise/30*0.35)/0.25"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-water-intake-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
