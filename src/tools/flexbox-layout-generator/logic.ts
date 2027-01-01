import { createCssRunner } from "../_shared/auto/css";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "direction",
    "kind": "select",
    "label": {
      "en": "Direction",
      "zh": "方向"
    },
    "defaultValue": "row",
    "options": [
      {
        "value": "row",
        "label": {
          "en": "Row",
          "zh": "横向"
        }
      },
      {
        "value": "column",
        "label": {
          "en": "Column",
          "zh": "纵向"
        }
      },
      {
        "value": "row-reverse",
        "label": {
          "en": "Row reverse",
          "zh": "横向反向"
        }
      },
      {
        "value": "column-reverse",
        "label": {
          "en": "Column reverse",
          "zh": "纵向反向"
        }
      }
    ]
  },
  {
    "id": "justify",
    "kind": "select",
    "label": {
      "en": "Justify",
      "zh": "主轴对齐"
    },
    "defaultValue": "space-between",
    "options": [
      {
        "value": "flex-start",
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
        "value": "flex-end",
        "label": {
          "en": "End",
          "zh": "终点"
        }
      },
      {
        "value": "space-between",
        "label": {
          "en": "Between",
          "zh": "两端"
        }
      },
      {
        "value": "space-around",
        "label": {
          "en": "Around",
          "zh": "环绕"
        }
      }
    ]
  },
  {
    "id": "align",
    "kind": "select",
    "label": {
      "en": "Align",
      "zh": "交叉轴对齐"
    },
    "defaultValue": "center",
    "options": [
      {
        "value": "stretch",
        "label": {
          "en": "Stretch",
          "zh": "拉伸"
        }
      },
      {
        "value": "flex-start",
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
        "value": "flex-end",
        "label": {
          "en": "End",
          "zh": "终点"
        }
      }
    ]
  },
  {
    "id": "wrap",
    "kind": "select",
    "label": {
      "en": "Wrap",
      "zh": "换行"
    },
    "defaultValue": "wrap",
    "options": [
      {
        "value": "nowrap",
        "label": {
          "en": "No wrap",
          "zh": "不换行"
        }
      },
      {
        "value": "wrap",
        "label": {
          "en": "Wrap",
          "zh": "换行"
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
const runner = createCssRunner("flexbox");

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-flexbox-layout-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
