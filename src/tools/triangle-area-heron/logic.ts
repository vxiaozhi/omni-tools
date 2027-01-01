import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "a",
    "kind": "number",
    "label": {
      "en": "Side a",
      "zh": "边 a"
    },
    "defaultValue": 3,
    "min": 0,
    "max": 1000000000,
    "step": "any"
  },
  {
    "id": "b",
    "kind": "number",
    "label": {
      "en": "Side b",
      "zh": "边 b"
    },
    "defaultValue": 4,
    "min": 0,
    "max": 1000000000,
    "step": "any"
  },
  {
    "id": "c",
    "kind": "number",
    "label": {
      "en": "Side c",
      "zh": "边 c"
    },
    "defaultValue": 5,
    "min": 0,
    "max": 1000000000,
    "step": "any"
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Area",
        "zh": "面积"
      },
      "expression": "sqrt(((a+b+c)/2)*(((a+b+c)/2)-a)*(((a+b+c)/2)-b)*(((a+b+c)/2)-c))"
    },
    {
      "label": {
        "en": "Perimeter",
        "zh": "周长"
      },
      "expression": "a+b+c"
    }
  ],
  "validations": [
    {
      "expression": "a+b>c && a+c>b && b+c>a",
      "error": {
        "en": "These side lengths cannot form a triangle",
        "zh": "这些边长无法构成三角形"
      }
    }
  ]
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-triangle-area-heron.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
