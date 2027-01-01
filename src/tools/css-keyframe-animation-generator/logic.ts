import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "name",
    "kind": "text",
    "label": {
      "en": "Animation name",
      "zh": "动画名称"
    },
    "defaultValue": "float"
  },
  {
    "id": "duration",
    "kind": "number",
    "label": {
      "en": "Duration (ms)",
      "zh": "时长（毫秒）"
    },
    "defaultValue": 1200,
    "min": 1,
    "max": 120000,
    "step": 1
  },
  {
    "id": "easing",
    "kind": "select",
    "label": {
      "en": "Easing",
      "zh": "缓动"
    },
    "defaultValue": "ease-in-out",
    "options": [
      {
        "value": "linear",
        "label": {
          "en": "linear",
          "zh": "linear"
        }
      },
      {
        "value": "ease",
        "label": {
          "en": "ease",
          "zh": "ease"
        }
      },
      {
        "value": "ease-in-out",
        "label": {
          "en": "ease-in-out",
          "zh": "ease-in-out"
        }
      }
    ]
  },
  {
    "id": "distance",
    "kind": "number",
    "label": {
      "en": "Travel distance (px)",
      "zh": "移动距离（px）"
    },
    "defaultValue": 12,
    "min": 0,
    "max": 500,
    "step": 1
  }
];
const runner = createCssRunner("animation");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-css-keyframe-animation-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
