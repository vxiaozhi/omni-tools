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
      "docker build -t name:tag .",
      "Build an image"
    ],
    [
      "docker run --rm image",
      "Run and remove a temporary container"
    ],
    [
      "docker compose up -d",
      "Start a Compose stack"
    ],
    [
      "docker compose ps",
      "List Compose services"
    ],
    [
      "docker logs -f container",
      "Follow container logs"
    ],
    [
      "docker inspect container",
      "Inspect metadata"
    ],
    [
      "docker exec -it container sh",
      "Open a shell in a container"
    ],
    [
      "docker image prune",
      "Remove unused images"
    ]
  ]
};
const runner = createReferenceRunner(config);

export const spec: ToolSpec = {
  fields,
  run: runner,
  download: {
    filename: "omnitools-docker-command-reference.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Reference results", zh: "参考结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
