import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "x",
    "kind": "number",
    "label": {
      "en": "X offset",
      "zh": "X 偏移"
    },
    "defaultValue": 0,
    "min": 0,
    "max": 12000,
    "step": 1
  },
  {
    "id": "y",
    "kind": "number",
    "label": {
      "en": "Y offset",
      "zh": "Y 偏移"
    },
    "defaultValue": 0,
    "min": 0,
    "max": 12000,
    "step": 1
  },
  {
    "id": "width",
    "kind": "number",
    "label": {
      "en": "Width",
      "zh": "宽度"
    },
    "defaultValue": 800,
    "min": 1,
    "max": 12000,
    "step": 1
  },
  {
    "id": "height",
    "kind": "number",
    "label": {
      "en": "Height",
      "zh": "高度"
    },
    "defaultValue": 600,
    "min": 1,
    "max": 12000,
    "step": 1
  }
];
export const spec = createImageSpec("crop", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
