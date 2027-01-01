import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "rooms",
    "kind": "number",
    "label": {
      "en": "Rooms",
      "zh": "房间数"
    },
    "defaultValue": 3,
    "min": 0,
    "max": 100,
    "step": 1
  },
  {
    "id": "boxesPerRoom",
    "kind": "number",
    "label": {
      "en": "Boxes per room",
      "zh": "每房间纸箱"
    },
    "defaultValue": 6,
    "min": 0,
    "max": 100,
    "step": 1
  },
  {
    "id": "kitchenExtra",
    "kind": "number",
    "label": {
      "en": "Kitchen extra boxes",
      "zh": "厨房额外纸箱"
    },
    "defaultValue": 4,
    "min": 0,
    "max": 100,
    "step": 1
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Estimated boxes",
        "zh": "预计纸箱数"
      },
      "expression": "rooms*boxesPerRoom+kitchenExtra"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-moving-box-estimator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
