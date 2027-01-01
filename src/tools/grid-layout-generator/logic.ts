import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "columns",
    "kind": "text",
    "label": {
      "en": "Columns",
      "zh": "列"
    },
    "defaultValue": "repeat(auto-fit, minmax(180px, 1fr))"
  },
  {
    "id": "align",
    "kind": "select",
    "label": {
      "en": "Align items",
      "zh": "项目对齐"
    },
    "defaultValue": "stretch",
    "options": [
      {
        "value": "stretch",
        "label": {
          "en": "Stretch",
          "zh": "拉伸"
        }
      },
      {
        "value": "start",
        "label": {
          "en": "Start",
          "zh": "起点"
        }
      },
      {
        "value": "center",
        "label": {
          "en": "Center",
          "zh": "居中"
        }
      },
      {
        "value": "end",
        "label": {
          "en": "End",
          "zh": "终点"
        }
      }
    ]
  },
  {
    "id": "gap",
    "kind": "number",
    "label": {
      "en": "Gap (px)",
      "zh": "间距（px）"
    },
    "defaultValue": 16,
    "min": 0,
    "max": 500,
    "step": 1
  }
];
const runner = createCssRunner("grid");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-grid-layout-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
