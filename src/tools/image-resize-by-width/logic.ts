import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "width",
    "kind": "number",
    "label": {
      "en": "Target width (px)",
      "zh": "目标宽度（px）"
    },
    "defaultValue": 1200,
    "min": 1,
    "max": 12000,
    "step": 1
  }
];
export const spec = createImageSpec("resize-width", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
