import { createReferenceRunner } from "../_shared/auto/reference";
import type { FieldSpec, FieldValue, Locale, ToolSpec } from "../_shared/auto/types";

const fields: FieldSpec[] = [
  {
    "id": "query",
    "kind": "text",
    "label": {
      "en": "Search",
      "zh": "搜索"
    },
    "defaultValue": "",
    "placeholder": {
      "en": "Filter the reference table…",
      "zh": "筛选参考表…"
    }
  }
];
const config = {
  "headers": [
    {
      "en": "Strategy",
      "zh": "策略"
    },
    {
      "en": "Use",
      "zh": "适用场景"
    }
  ],
  "rows": [
    [
      "Trunk-based",
      "Short-lived branches and frequent integration"
    ],
    [
      "GitHub Flow",
      "Small feature branches merged to main"
    ],
    [
      "Release branches",
      "Maintain multiple supported versions"
    ],
    [
      "Hotfix branch",
      "Urgent production correction from a release tag"
    ],
    [
      "Feature flag",
      "Integrate code before exposing behavior"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-git-branch-strategy-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
