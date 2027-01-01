import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "strength",
    "kind": "number",
    "label": {
      "en": "Strength",
      "zh": "强度"
    },
    "defaultValue": 0.55,
    "min": 0,
    "max": 1,
    "step": 0.05
  }
];
export const spec = createImageSpec("vignette", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
