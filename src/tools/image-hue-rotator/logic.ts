import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "degrees",
    "kind": "number",
    "label": {
      "en": "Hue rotation (degrees)",
      "zh": "色相旋转"
    },
    "defaultValue": 90,
    "min": -180,
    "max": 180,
    "step": 1
  }
];
export const spec = createImageSpec("hue-rotate", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
