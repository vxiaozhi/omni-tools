import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "length",
    "kind": "number",
    "label": {
      "en": "Length (m)",
      "zh": "长度（m）"
    },
    "defaultValue": 3,
    "min": 0,
    "max": 100000,
    "step": 0.01
  },
  {
    "id": "width",
    "kind": "number",
    "label": {
      "en": "Width (m)",
      "zh": "宽度（m）"
    },
    "defaultValue": 2,
    "min": 0,
    "max": 100000,
    "step": 0.01
  },
  {
    "id": "thickness",
    "kind": "number",
    "label": {
      "en": "Thickness (cm)",
      "zh": "厚度（cm）"
    },
    "defaultValue": 10,
    "min": 0.1,
    "max": 1000,
    "step": 0.1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Concrete volume",
        "zh": "混凝土体积"
      },
      "expression": "length*width*thickness/100",
      "suffix": "m³"
    },
    {
      "label": {
        "en": "Approx. 40 kg bags",
        "zh": "约需 40kg 袋数"
      },
      "expression": "length*width*thickness/100/0.025"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-concrete-volume-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
