import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "radius",
    "kind": "number",
    "label": {
      "en": "Corner radius (px)",
      "zh": "圆角半径（px）"
    },
    "defaultValue": 32,
    "min": 0,
    "max": 1000,
    "step": 1
  }
];
export const spec = createImageSpec("rounded-corners", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
