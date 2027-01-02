import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "a",
    "kind": "number",
    "label": {
      "en": "Value 1",
      "zh": "数值 1"
    },
    "defaultValue": 2,
    "min": -1000000000000,
    "max": 1000000000000,
    "step": "any"
  },
  {
    "id": "b",
    "kind": "number",
    "label": {
      "en": "Value 2",
      "zh": "数值 2"
    },
    "defaultValue": 4,
    "min": -1000000000000,
    "max": 1000000000000,
    "step": "any"
  },
  {
    "id": "c",
    "kind": "number",
    "label": {
      "en": "Value 3",
      "zh": "数值 3"
    },
    "defaultValue": 4,
    "min": -1000000000000,
    "max": 1000000000000,
    "step": "any"
  },
  {
    "id": "d",
    "kind": "number",
    "label": {
      "en": "Value 4",
      "zh": "数值 4"
    },
    "defaultValue": 6,
    "min": -1000000000000,
    "max": 1000000000000,
    "step": "any"
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Population standard deviation",
        "zh": "总体标准差"
      },
      "expression": "stdev(a,b,c,d)"
    },
    {
      "label": {
        "en": "Mean",
        "zh": "平均值"
      },
      "expression": "mean(a,b,c,d)"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-four-number-standard-deviation.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
