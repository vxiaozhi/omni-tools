import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "amount",
    "kind": "number",
    "label": {
      "en": "Saturation (%)",
      "zh": "饱和度（%）"
    },
    "defaultValue": 140,
    "min": 0,
    "max": 300,
    "step": 1
  }
];
export const spec = createImageSpec("saturation", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
