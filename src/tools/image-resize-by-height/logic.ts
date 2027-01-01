import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "height",
    "kind": "number",
    "label": {
      "en": "Target height (px)",
      "zh": "目标高度（px）"
    },
    "defaultValue": 800,
    "min": 1,
    "max": 12000,
    "step": 1
  }
];
export const spec = createImageSpec("resize-height", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
