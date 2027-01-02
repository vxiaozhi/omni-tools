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
    "defaultValue": "location {{path}} {\n  proxy_pass {{upstream}};\n  proxy_set_header Host $host;\n  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n  proxy_set_header X-Forwarded-Proto $scheme;\n}"
  },
  {
    "id": "path",
    "kind": "text",
    "label": {
      "en": "Path",
      "zh": "路径"
    },
    "defaultValue": "/api/"
  },
  {
    "id": "upstream",
    "kind": "text",
    "label": {
      "en": "Upstream",
      "zh": "上游地址"
    },
    "defaultValue": "http://127.0.0.1:8080"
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
    filename: "omnitools-nginx-location-generator.txt",
    mimeType: "text/plain"
  },
  resultTitle: { en: "Result", zh: "结果" },
};

export const runTool = (values: Record<string, FieldValue>, locale: Locale = "en") => spec.run(values, locale);
