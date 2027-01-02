import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "c1",
    "kind": "number",
    "label": {
      "en": "Credits 1",
      "zh": "学分 1"
    },
    "defaultValue": 3,
    "min": 0,
    "max": 30,
    "step": 1
  },
  {
    "id": "g1",
    "kind": "number",
    "label": {
      "en": "Grade point 1",
      "zh": "绩点 1"
    },
    "defaultValue": 4,
    "min": 0,
    "max": 5,
    "step": 0.01
  },
  {
    "id": "c2",
    "kind": "number",
    "label": {
      "en": "Credits 2",
      "zh": "学分 2"
    },
    "defaultValue": 4,
    "min": 0,
    "max": 30,
    "step": 1
  },
  {
    "id": "g2",
    "kind": "number",
    "label": {
      "en": "Grade point 2",
      "zh": "绩点 2"
    },
    "defaultValue": 3.7,
    "min": 0,
    "max": 5,
    "step": 0.01
  },
  {
    "id": "c3",
    "kind": "number",
    "label": {
      "en": "Credits 3",
      "zh": "学分 3"
    },
    "defaultValue": 3,
    "min": 0,
    "max": 30,
    "step": 1
  },
  {
    "id": "g3",
    "kind": "number",
    "label": {
      "en": "Grade point 3",
      "zh": "绩点 3"
    },
    "defaultValue": 3.3,
    "min": 0,
    "max": 5,
    "step": 0.01
  },
  {
    "id": "c4",
    "kind": "number",
    "label": {
      "en": "Credits 4",
      "zh": "学分 4"
    },
    "defaultValue": 2,
    "min": 0,
    "max": 30,
    "step": 1
  },
  {
    "id": "g4",
    "kind": "number",
    "label": {
      "en": "Grade point 4",
      "zh": "绩点 4"
    },
    "defaultValue": 4,
    "min": 0,
    "max": 5,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Weighted GPA",
        "zh": "加权 GPA"
      },
      "expression": "(c1*g1+c2*g2+c3*g3+c4*g4)/(c1+c2+c3+c4)"
    },
    {
      "label": {
        "en": "Total credits",
        "zh": "总学分"
      },
      "expression": "c1+c2+c3+c4"
    }
  ],
  "validations": [
    {
      "expression": "c1+c2+c3+c4 > 0",
      "error": {
        "en": "Total credits must be positive",
        "zh": "总学分必须大于 0"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-gpa-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
