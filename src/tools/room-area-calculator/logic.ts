import { createFormulaRunner } from "../_shared/auto/formula";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "length",
    "kind": "number",
    "label": {
      "en": "Length",
      "zh": "长度"
    },
    "defaultValue": 4.5,
    "min": 0,
    "max": 100000,
    "step": 0.01
  },
  {
    "id": "width",
    "kind": "number",
    "label": {
      "en": "Width",
      "zh": "宽度"
    },
    "defaultValue": 3.6,
    "min": 0,
    "max": 100000,
    "step": 0.01
  },
  {
    "id": "height",
    "kind": "number",
    "label": {
      "en": "Height",
      "zh": "高度"
    },
    "defaultValue": 2.8,
    "min": 0,
    "max": 100000,
    "step": 0.01
  }
];
const config = {
  "outputs": [
    {
      "label": {
        "en": "Floor area",
        "zh": "地面面积"
      },
      "expression": "length*width"
    },
    {
      "label": {
        "en": "Wall area",
        "zh": "墙面面积"
      },
      "expression": "2*(length+width)*height"
    },
    {
      "label": {
        "en": "Ceiling area",
        "zh": "天花板面积"
      },
      "expression": "length*width"
    },
    {
      "label": {
        "en": "Room volume",
        "zh": "房间体积"
      },
      "expression": "length*width*height"
    }
  ],
  "validations": []
};
const runner = createFormulaRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-room-area-calculator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
