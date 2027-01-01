import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "area",
    "kind": "number",
    "label": {
      "en": "Area to paint (m²)",
      "zh": "涂刷面积（m²）"
    },
    "defaultValue": 45,
    "min": 0,
    "max": 10000000,
    "step": 0.1
  },
  {
    "id": "coats",
    "kind": "number",
    "label": {
      "en": "Coats",
      "zh": "涂层数"
    },
    "defaultValue": 2,
    "min": 1,
    "max": 20,
    "step": 1
  },
  {
    "id": "coverage",
    "kind": "number",
    "label": {
      "en": "Coverage per liter (m²)",
      "zh": "每升覆盖率（m²）"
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
        "en": "Paint required",
        "zh": "所需涂料"
      },
      "expression": "area*coats/coverage",
      "suffix": "L"
    },
    {
      "label": {
        "en": "Approx. 5L cans",
        "zh": "约需 5 升装"
      },
      "expression": "area*coats/coverage/5"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-paint-coverage-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
