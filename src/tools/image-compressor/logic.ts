import { createImageSpec } from "../_shared/auto/image";
import type { FieldSpec, FieldValue, Locale } from "../_shared/auto/types";

const fieldSpecs: FieldSpec[] = [
  {
    "id": "quality",
    "kind": "number",
    "label": {
      "en": "Quality (%)",
      "zh": "质量（%）"
    },
    "defaultValue": 80,
    "min": 1,
    "max": 100,
    "step": 1
  },
  {
    "id": "format",
    "kind": "select",
    "label": {
      "en": "Output format",
      "zh": "输出格式"
    },
    "defaultValue": "image/jpeg",
    "options": [
      {
        "value": "image/jpeg",
        "label": {
          "en": "JPEG",
          "zh": "JPEG"
        }
      },
      {
        "value": "image/webp",
        "label": {
          "en": "WebP",
          "zh": "WebP"
        }
      },
      {
        "value": "image/png",
        "label": {
          "en": "PNG",
          "zh": "PNG"
        }
      }
    ]
  }
];
export const spec = createImageSpec("compress", fieldSpecs);
export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
