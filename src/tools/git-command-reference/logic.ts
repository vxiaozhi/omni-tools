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
      "en": "Command",
      "zh": "命令"
    },
    {
      "en": "Purpose",
      "zh": "用途"
    }
  ],
  "rows": [
    [
      "git status",
      "Show working tree status"
    ],
    [
      "git add -p",
      "Stage changes interactively"
    ],
    [
      "git diff --staged",
      "Show staged changes"
    ],
    [
      "git commit -s",
      "Commit with a DCO sign-off"
    ],
    [
      "git switch -c",
      "Create and switch to a branch"
    ],
    [
      "git fetch --prune",
      "Prune deleted remote refs"
    ],
    [
      "git rebase -i",
      "Edit a commit series"
    ],
    [
      "git cherry-pick",
      "Apply one commit"
    ],
    [
      "git reflog",
      "Inspect local reference history"
    ],
    [
      "git worktree add",
      "Create a linked worktree"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-git-command-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
