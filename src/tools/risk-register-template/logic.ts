import { createTextRunner } from "../_shared/auto/text";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "input",
    "kind": "textarea",
    "label": {
      "en": "Template",
      "zh": "模板"
    },
    "defaultValue": "### Risk\n{{risk}}\n\n- **Probability:** {{probability}}\n- **Impact:** {{impact}}\n- **Owner:** {{owner}}\n- **Mitigation:** {{mitigation}}\n- **Trigger:** {{trigger}}"
  },
  {
    "id": "risk",
    "kind": "text",
    "label": {
      "en": "Risk",
      "zh": "风险"
    },
    "defaultValue": "The release artifact exceeds the size budget."
  },
  {
    "id": "probability",
    "kind": "select",
    "label": {
      "en": "Probability",
      "zh": "概率"
    },
    "defaultValue": "medium",
    "options": [
      {
        "value": "low",
        "label": {
          "en": "Low",
          "zh": "低"
        }
      },
      {
        "value": "medium",
        "label": {
          "en": "Medium",
          "zh": "中"
        }
      },
      {
        "value": "high",
        "label": {
          "en": "High",
          "zh": "高"
        }
      }
    ]
  },
  {
    "id": "impact",
    "kind": "select",
    "label": {
      "en": "Impact",
      "zh": "影响"
    },
    "defaultValue": "high",
    "options": [
      {
        "value": "low",
        "label": {
          "en": "Low",
          "zh": "低"
        }
      },
      {
        "value": "medium",
        "label": {
          "en": "Medium",
          "zh": "中"
        }
      },
      {
        "value": "high",
        "label": {
          "en": "High",
          "zh": "高"
        }
      }
    ]
  },
  {
    "id": "owner",
    "kind": "text",
    "label": {
      "en": "Owner",
      "zh": "负责人"
    },
    "defaultValue": "Release owner"
  },
  {
    "id": "mitigation",
    "kind": "text",
    "label": {
      "en": "Mitigation",
      "zh": "缓解措施"
    },
    "defaultValue": "Measure the artifact after the first batch."
  },
  {
    "id": "trigger",
    "kind": "text",
    "label": {
      "en": "Trigger",
      "zh": "触发条件"
    },
    "defaultValue": "Tar exceeds 95 MiB."
  }
];
const config = {
  "operation": "template"
};
const runner = createTextRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-risk-register-template.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
