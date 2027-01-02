import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "size",
    "kind": "number",
    "label": {
      "en": "Border size (px)",
      "zh": "边框尺寸（px）"
    },
    "defaultValue": 16,
    "min": 0,
    "max": 500,
    "step": 1
  },
  {
    "id": "color",
    "kind": "color",
    "label": {
      "en": "Border color",
      "zh": "边框颜色"
    },
    "defaultValue": "#ffffff"
  }
];
export const spec = createImageSpec("border", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
