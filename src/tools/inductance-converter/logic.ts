import { createUnitRunner } from "../_shared/auto/unit";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "value",
    "kind": "number",
    "label": {
      "en": "Value",
      "zh": "数值"
    },
    "defaultValue": 1,
    "step": "any"
  },
  {
    "id": "from",
    "kind": "select",
    "label": {
      "en": "From unit",
      "zh": "源单位"
    },
    "defaultValue": "mh",
    "options": [
      {
        "value": "h",
        "label": {
          "en": "Henry",
          "zh": "亨利"
        }
      },
      {
        "value": "mh",
        "label": {
          "en": "Millihenry",
          "zh": "毫亨"
        }
      },
      {
        "value": "uh",
        "label": {
          "en": "Microhenry",
          "zh": "微亨"
        }
      },
      {
        "value": "nh",
        "label": {
          "en": "Nanohenry",
          "zh": "纳亨"
        }
      }
    ]
  },
  {
    "id": "to",
    "kind": "select",
    "label": {
      "en": "To unit",
      "zh": "目标单位"
    },
    "defaultValue": "uh",
    "options": [
      {
        "value": "h",
        "label": {
          "en": "Henry",
          "zh": "亨利"
        }
      },
      {
        "value": "mh",
        "label": {
          "en": "Millihenry",
          "zh": "毫亨"
        }
      },
      {
        "value": "uh",
        "label": {
          "en": "Microhenry",
          "zh": "微亨"
        }
      },
      {
        "value": "nh",
        "label": {
          "en": "Nanohenry",
          "zh": "纳亨"
        }
      }
    ]
  }
];
const config = {
  "units": [
    {
      "id": "h",
      "label": {
        "en": "Henry",
        "zh": "亨利"
      },
      "factor": 1,
      "symbol": "H"
    },
    {
      "id": "mh",
      "label": {
        "en": "Millihenry",
        "zh": "毫亨"
      },
      "factor": 0.001,
      "symbol": "mH"
    },
    {
      "id": "uh",
      "label": {
        "en": "Microhenry",
        "zh": "微亨"
      },
      "factor": 0.000001,
      "symbol": "µH"
    },
    {
      "id": "nh",
      "label": {
        "en": "Nanohenry",
        "zh": "纳亨"
      },
      "factor": 1e-9,
      "symbol": "nH"
    }
  ]
};
const runner = createUnitRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-inductance-converter.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
