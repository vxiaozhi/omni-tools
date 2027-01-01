import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "dark",
    "kind": "color",
    "label": {
      "en": "Dark color",
      "zh": "暗部颜色"
    },
    "defaultValue": "#0f172a"
  },
  {
    "id": "light",
    "kind": "color",
    "label": {
      "en": "Light color",
      "zh": "亮部颜色"
    },
    "defaultValue": "#f8fafc"
  }
];
export const spec = createImageSpec("duotone", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
