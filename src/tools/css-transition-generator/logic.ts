import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "property",
    "kind": "text",
    "label": {
      "en": "Property",
      "zh": "属性"
    },
    "defaultValue": "transform"
  },
  {
    "id": "duration",
    "kind": "number",
    "label": {
      "en": "Duration (ms)",
      "zh": "时长（毫秒）"
    },
    "defaultValue": 250,
    "min": 0,
    "max": 60000,
    "step": 1
  },
  {
    "id": "easing",
    "kind": "select",
    "label": {
      "en": "Easing",
      "zh": "缓动"
    },
    "defaultValue": "ease",
    "options": [
      {
        "value": "ease",
        "label": {
          "en": "ease",
          "zh": "ease"
        }
      },
      {
        "value": "linear",
        "label": {
          "en": "linear",
          "zh": "linear"
        }
      },
      {
        "value": "ease-in",
        "label": {
          "en": "ease-in",
          "zh": "ease-in"
        }
      },
      {
        "value": "ease-out",
        "label": {
          "en": "ease-out",
          "zh": "ease-out"
        }
      },
      {
        "value": "ease-in-out",
        "label": {
          "en": "ease-in-out",
          "zh": "ease-in-out"
        }
      },
      {
        "value": "cubic-bezier(0.2, 0, 0, 1)",
        "label": {
          "en": "Spring-like curve",
          "zh": "弹性曲线"
        }
      }
    ]
  },
  {
    "id": "delay",
    "kind": "number",
    "label": {
      "en": "Delay (ms)",
      "zh": "延迟（毫秒）"
    },
    "defaultValue": 0,
    "min": 0,
    "max": 60000,
    "step": 1
  }
];
const runner = createCssRunner("transition");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-css-transition-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
