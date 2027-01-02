import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "color1",
    "kind": "color",
    "label": {
      "en": "Start color",
      "zh": "起始颜色"
    },
    "defaultValue": "#2563eb"
  },
  {
    "id": "color2",
    "kind": "color",
    "label": {
      "en": "End color",
      "zh": "结束颜色"
    },
    "defaultValue": "#7c3aed"
  },
  {
    "id": "angle",
    "kind": "number",
    "label": {
      "en": "Angle (degrees)",
      "zh": "角度"
    },
    "defaultValue": 135,
    "min": -360,
    "max": 360,
    "step": 1
  }
];
const runner = createCssRunner("gradient");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-linear-gradient-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
