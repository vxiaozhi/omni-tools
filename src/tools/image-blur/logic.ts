import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "radius",
    "kind": "number",
    "label": {
      "en": "Blur radius (px)",
      "zh": "模糊半径（px）"
    },
    "defaultValue": 4,
    "min": 0,
    "max": 50,
    "step": 0.5
  }
];
export const spec = createImageSpec("blur", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
