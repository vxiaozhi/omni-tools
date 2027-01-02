import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "color1",
    "kind": "color",
    "label": {
      "en": "Thumb color",
      "zh": "滑块颜色"
    },
    "defaultValue": "#64748b"
  },
  {
    "id": "color2",
    "kind": "color",
    "label": {
      "en": "Track color",
      "zh": "轨道颜色"
    },
    "defaultValue": "#e2e8f0"
  },
  {
    "id": "size",
    "kind": "number",
    "label": {
      "en": "Size (px)",
      "zh": "尺寸"
    },
    "defaultValue": 10,
    "min": 2,
    "max": 40,
    "step": 1
  }
];
const runner = createCssRunner("scrollbar-style");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-css-scrollbar-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
