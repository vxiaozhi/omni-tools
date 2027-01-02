import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "nominal",
    "kind": "number",
    "label": {
      "en": "Nominal annual rate (%)",
      "zh": "名义年利率（%）"
    },
    "defaultValue": 12,
    "min": -100,
    "max": 1000,
    "step": 0.01
  },
  {
    "id": "compounds",
    "kind": "number",
    "label": {
      "en": "Compounds per year",
      "zh": "每年复利次数"
    },
    "defaultValue": 12,
    "min": 1,
    "max": 365,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Effective annual rate",
        "zh": "实际年利率"
      },
      "expression": "((1+nominal/100/compounds)^compounds-1)*100",
      "suffix": "%"
    },
    {
      "label": {
        "en": "Effective decimal",
        "zh": "实际年利率小数"
      },
      "expression": "(1+nominal/100/compounds)^compounds-1"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-effective-annual-rate.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
