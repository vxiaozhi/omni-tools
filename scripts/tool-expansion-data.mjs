export const CATEGORY_QUOTAS = {
  development: 70,
  text: 35,
  data: 30,
  converter: 28,
  encoding: 15,
  security: 26,
  network: 16,
  time: 14,
  math: 20,
  finance: 28,
  business: 18,
  design: 33,
  generator: 28,
  "images-media": 38,
  productivity: 24,
  ai: 14,
  health: 14,
  life: 20,
  education: 14,
  fun: 15
};

const C = (en, zh) => ({ en, zh });

const TF = (id, en, zh, defaultValue = "", extra = {}) => ({
  id,
  kind: "text",
  label: C(en, zh),
  defaultValue,
  ...extra
});
const AF = (id, en, zh, defaultValue = "", extra = {}) => ({
  id,
  kind: "textarea",
  label: C(en, zh),
  defaultValue,
  ...extra
});
const NF = (id, en, zh, defaultValue = 0, min, max, step = 1, extra = {}) => ({
  id,
  kind: "number",
  label: C(en, zh),
  defaultValue,
  min,
  max,
  step,
  ...extra
});
const SF = (id, en, zh, defaultValue, options, extra = {}) => ({
  id,
  kind: "select",
  label: C(en, zh),
  defaultValue,
  options: options.map(([value, optionEn, optionZh]) => ({
    value: String(value),
    label: C(optionEn, optionZh)
  })),
  ...extra
});
const BF = (id, en, zh, defaultValue = false, hintEn = "", hintZh = "") => ({
  id,
  kind: "checkbox",
  label: C(en, zh),
  defaultValue,
  ...(hintEn ? { hint: C(hintEn, hintZh) } : {})
});
const DF = (id, en, zh, defaultValue) => ({
  id,
  kind: "date",
  label: C(en, zh),
  defaultValue
});
const ColorF = (id, en, zh, defaultValue = "#2563eb") => ({
  id,
  kind: "color",
  label: C(en, zh),
  defaultValue
});

const icons = {
  development: "Braces",
  text: "Wrench",
  data: "Braces",
  converter: "Binary",
  encoding: "Binary",
  security: "Fingerprint",
  network: "Link2",
  time: "Clock3",
  math: "Hash",
  finance: "Hash",
  business: "Hash",
  design: "Wrench",
  generator: "Hash",
  "images-media": "Wrench",
  productivity: "Wrench",
  ai: "Wrench",
  health: "Hash",
  life: "Wrench",
  education: "Braces",
  fun: "Wrench"
};

const tools = [];

function add({
  category,
  pluginId,
  en,
  zh,
  descEn,
  descZh,
  engine,
  config = {},
  fields = [],
  source = "chicogong/html-tools",
  sourceRef,
  featured = false,
  tags = []
}) {
  if (!CATEGORY_QUOTAS[category]) throw new Error(`Unknown category: ${category}`);
  tools.push({
    pluginId,
    category,
    icon: icons[category],
    featured,
    tags: [...new Set([category, ...pluginId.split("-"), ...tags].filter(Boolean))].slice(0, 8),
    i18n: {
      en: {
        name: en,
        description: descEn,
        help: `${descEn} All calculations and transformations run locally in this browser sandbox.`
      },
      zh: {
        name: zh,
        description: descZh,
        help: `${descZh} 全部计算与转换均在当前浏览器沙箱内完成。`
      }
    },
    engine,
    config,
    fields,
    source,
    sourceRef:
      sourceRef ??
      "chicogong/html-tools / assets/data/tools-catalog.json (feature: " + en + ")"
  });
}

function formula({
  category,
  pluginId,
  en,
  zh,
  descEn,
  descZh,
  fields,
  outputs,
  validations = [],
  source,
  sourceRef
}) {
  add({
    category,
    pluginId,
    en,
    zh,
    descEn,
    descZh,
    engine: "formula",
    fields,
    config: {
      outputs: outputs.map((output) => ({
        label: C(output.en, output.zh),
        expression: output.expr,
        ...(output.suffix ? { suffix: output.suffix } : {}),
        ...(output.digits !== undefined ? { digits: output.digits } : {})
      })),
      validations: validations.map((validation) => ({
        expression: validation.expr,
        error: C(validation.en, validation.zh)
      }))
    },
    source,
    sourceRef
  });
}

function textTool({ category, pluginId, en, zh, descEn, descZh, operation, fields, source, sourceRef }) {
  add({
    category,
    pluginId,
    en,
    zh,
    descEn,
    descZh,
    engine: "text",
    fields,
    config: { operation },
    source,
    sourceRef
  });
}

function codec({ category, pluginId, en, zh, descEn, descZh, operation, fields, source, sourceRef }) {
  add({
    category,
    pluginId,
    en,
    zh,
    descEn,
    descZh,
    engine: "codec",
    fields,
    config: { operation },
    source,
    sourceRef
  });
}

function dataTool({ category, pluginId, en, zh, descEn, descZh, operation, fields, source, sourceRef }) {
  add({
    category,
    pluginId,
    en,
    zh,
    descEn,
    descZh,
    engine: "data",
    fields,
    config: { operation },
    source,
    sourceRef
  });
}

function securityTool({ category, pluginId, en, zh, descEn, descZh, operation, fields, source, sourceRef }) {
  add({
    category,
    pluginId,
    en,
    zh,
    descEn,
    descZh,
    engine: "security",
    fields,
    config: { operation },
    source,
    sourceRef
  });
}

function reference({ category, pluginId, en, zh, descEn, descZh, headers, rows, fields, source, sourceRef }) {
  add({
    category,
    pluginId,
    en,
    zh,
    descEn,
    descZh,
    engine: "reference",
    fields: [
      TF("query", "Search", "搜索", "", {
        placeholder: C("Filter the reference table…", "筛选参考表…")
      }),
      ...(fields ?? [])
    ],
    config: {
      headers: headers.map(([headerEn, headerZh]) => C(headerEn, headerZh)),
      rows
    },
    source: source ?? "chicogong/html-tools",
    sourceRef: sourceRef ?? `chicogong/html-tools / assets/data/tools-catalog.json (feature: ${en})`
  });
}

function templateTool({ category, pluginId, en, zh, descEn, descZh, template, fields, source, sourceRef }) {
  textTool({
    category,
    pluginId,
    en,
    zh,
    descEn,
    descZh,
    operation: "template",
    fields: [AF("input", "Template", "模板", template), ...fields],
    source,
    sourceRef
  });
}

// Development: code generators, transformation helpers, and searchable references.
const devReferences = [
  ["git-command-reference", "Git command reference", "Git 命令速查", [["Command", "命令"], ["Purpose", "用途"]], [
    ["git status", "Show working tree status"], ["git add -p", "Stage changes interactively"], ["git diff --staged", "Show staged changes"],
    ["git commit -s", "Commit with a DCO sign-off"], ["git switch -c", "Create and switch to a branch"], ["git fetch --prune", "Prune deleted remote refs"],
    ["git rebase -i", "Edit a commit series"], ["git cherry-pick", "Apply one commit"], ["git reflog", "Inspect local reference history"], ["git worktree add", "Create a linked worktree"]
  ]],
  ["sql-syntax-reference", "SQL syntax reference", "SQL 语法速查", [["Clause", "子句"], ["Example", "示例"]], [
    ["SELECT", "SELECT id, name FROM users;"], ["WHERE", "WHERE status = 'active'"], ["JOIN", "FROM a JOIN b ON a.id = b.a_id"],
    ["GROUP BY", "GROUP BY category HAVING COUNT(*) > 1"], ["ORDER BY", "ORDER BY created_at DESC"], ["LIMIT", "LIMIT 50 OFFSET 100"],
    ["WITH", "WITH recent AS (SELECT ...) SELECT * FROM recent"], ["UPSERT", "INSERT ... ON CONFLICT (id) DO UPDATE ..."]
  ]],
  ["regex-token-reference", "Regular expression reference", "正则表达式速查", [["Token", "匹配"], ["Meaning", "含义"]], [
    [".", "Any character except a line break"], ["\\d", "A decimal digit"], ["\\w", "A word character"], ["\\s", "Whitespace"],
    ["^", "Start of text or line"], ["$", "End of text or line"], ["*", "Zero or more"], ["+", "One or more"], ["?", "Optional"],
    ["{m,n}", "Between m and n repetitions"], ["[]", "Character class"], ["()", "Capturing group"], ["(?:)", "Non-capturing group"], ["(?=)", "Lookahead"]
  ]],
  ["bash-command-reference", "Bash command reference", "Bash 命令速查", [["Command", "命令"], ["Purpose", "用途"]], [
    ["set -euo pipefail", "Enable strict shell failure handling"], ["find . -name '*.js'", "Find files by name"], ["rg pattern", "Fast text search"],
    ["xargs -0", "Read NUL-delimited arguments"], ["tar -czf x.tgz dir", "Archive a directory"], ["sha256sum file", "Hash a file"],
    ["command -v tool", "Check whether a command exists"], ["mktemp -d", "Create a temporary directory"]
  ]],
  ["linux-signal-reference", "Linux signal reference", "Linux 信号速查", [["Signal", "信号"], ["Number", "编号"], ["Meaning", "含义"]], [
    ["SIGHUP", "1", "Terminal hangup or configuration reload"], ["SIGINT", "2", "Interactive interrupt"], ["SIGQUIT", "3", "Quit and dump core"],
    ["SIGKILL", "9", "Forced termination; cannot be caught"], ["SIGTERM", "15", "Graceful termination request"], ["SIGSTOP", "19", "Pause a process"],
    ["SIGCONT", "18", "Continue a paused process"], ["SIGUSR1", "10", "Application-defined signal"], ["SIGUSR2", "12", "Second application-defined signal"]
  ]],
  ["http-method-reference", "HTTP method reference", "HTTP 方法速查", [["Method", "方法"], ["Safe", "安全"], ["Idempotent", "幂等"], ["Use", "用途"]], [
    ["GET", "Yes", "Yes", "Retrieve a representation"], ["HEAD", "Yes", "Yes", "Retrieve headers only"], ["OPTIONS", "Yes", "Yes", "Discover communication options"],
    ["POST", "No", "No", "Create or process data"], ["PUT", "No", "Yes", "Replace a resource"], ["PATCH", "No", "No", "Partially modify a resource"],
    ["DELETE", "No", "Yes", "Remove a resource"], ["TRACE", "Yes", "Yes", "Echo the request (diagnostic)"]
  ]],
  ["docker-command-reference", "Docker command reference", "Docker 命令速查", [["Command", "命令"], ["Purpose", "用途"]], [
    ["docker build -t name:tag .", "Build an image"], ["docker run --rm image", "Run and remove a temporary container"], ["docker compose up -d", "Start a Compose stack"],
    ["docker compose ps", "List Compose services"], ["docker logs -f container", "Follow container logs"], ["docker inspect container", "Inspect metadata"],
    ["docker exec -it container sh", "Open a shell in a container"], ["docker image prune", "Remove unused images"]
  ]],
  ["npm-command-reference", "npm command reference", "npm 命令速查", [["Command", "命令"], ["Purpose", "用途"]], [
    ["npm ci", "Install exactly from the lockfile"], ["npm install pkg", "Add a dependency"], ["npm run script", "Run a package script"],
    ["npm test", "Run the test script"], ["npm outdated", "Show outdated packages"], ["npm audit", "Inspect dependency advisories"],
    ["npm pack", "Create a package tarball"], ["npm publish", "Publish a package"]
  ]],
  ["unix-permission-reference", "Unix permission reference", "Unix 权限速查", [["Symbolic", "符号"], ["Octal", "八进制"], ["Meaning", "含义"]], [
    ["rwx------", "700", "Owner can read, write, execute"], ["rwxr-xr-x", "755", "Owner writes; everyone executes"],
    ["rw-r--r--", "644", "Owner writes; everyone reads"], ["rw-rw-r--", "664", "Owner and group write"], ["rwxr-x---", "750", "Owner full; group execute"],
    ["rw-------", "600", "Private read/write"], ["r--r--r--", "444", "Read-only to everyone"], ["rwxrwx---", "770", "Owner and group full access"]
  ]],
  ["cron-field-reference", "Cron field reference", "Cron 字段速查", [["Field", "字段"], ["Values", "取值"], ["Example", "示例"]], [
    ["Minute", "0-59", "*/5"], ["Hour", "0-23", "9-17"], ["Day of month", "1-31", "1,15"], ["Month", "1-12", "1-6"],
    ["Day of week", "0-7", "1-5"], ["Workday morning", "0-59 0-23 1-31 1-12 1-5", "0 9 * * 1-5"], ["Every fifteen minutes", "*/15 * * * *", "*/15 * * * *"]
  ]],
  ["semver-reference", "Semantic version reference", "语义化版本速查", [["Part", "部分"], ["Rule", "规则"]], [
    ["MAJOR", "Incompatible API changes"], ["MINOR", "Backward-compatible features"], ["PATCH", "Backward-compatible fixes"],
    ["1.0.0-alpha.1", "Pre-release identifier"], ["1.0.0+build.7", "Build metadata, ignored for precedence"], ["^1.2.3", "Compatible with 1.x.x"],
    ["~1.2.3", "Compatible with 1.2.x"], [">=1.2.0 <2.0.0", "Explicit range"]
  ]],
  ["javascript-keyword-reference", "JavaScript keyword reference", "JavaScript 关键字速查", [["Keyword", "关键字"], ["Purpose", "用途"]], [
    ["const", "Block-scoped binding without reassignment"], ["let", "Block-scoped mutable binding"], ["function", "Declare a function"],
    ["async / await", "Work with promises"], ["class", "Declare a class"], ["import / export", "Use ES modules"],
    ["try / catch", "Handle exceptions"], ["typeof", "Inspect primitive type"], ["instanceof", "Test prototype chain"], ["yield", "Pause a generator"]
  ]],
  ["typescript-utility-types-reference", "TypeScript utility types", "TypeScript 工具类型速查", [["Utility type", "工具类型"], ["Result", "作用"]], [
    ["Partial<T>", "All properties optional"], ["Required<T>", "All properties required"], ["Readonly<T>", "All properties readonly"],
    ["Pick<T, K>", "Select properties"], ["Omit<T, K>", "Remove properties"], ["Record<K, T>", "Map keys to a value type"],
    ["Exclude<T, U>", "Remove matching union members"], ["Extract<T, U>", "Keep matching union members"], ["ReturnType<F>", "Function return type"],
    ["Awaited<T>", "Unwrap nested promises"], ["NonNullable<T>", "Remove null and undefined"]
  ]],
  ["python-builtins-reference", "Python built-in reference", "Python 内置函数速查", [["Function", "函数"], ["Purpose", "用途"]], [
    ["len(seq)", "Number of items"], ["range(start, stop, step)", "Integer sequence"], ["enumerate(seq)", "Index and value pairs"],
    ["zip(a, b)", "Iterate over parallel items"], ["map(func, seq)", "Transform items"], ["filter(func, seq)", "Keep matching items"],
    ["sorted(seq)", "New sorted list"], ["any(seq)", "True if any item is truthy"], ["all(seq)", "True if all items are truthy"],
    ["getattr(obj, name)", "Read an attribute dynamically"], ["isinstance(obj, cls)", "Check an instance type"]
  ]],
  ["go-format-verbs-reference", "Go format verb reference", "Go 格式化占位符速查", [["Verb", "占位符"], ["Purpose", "用途"]], [
    ["%v", "Default representation"], ["%+v", "Struct with field names"], ["%#v", "Go-syntax representation"], ["%T", "Type"],
    ["%q", "Quoted string or character"], ["%d", "Decimal integer"], ["%x / %X", "Hexadecimal"], ["%f", "Floating point"],
    ["%t", "Boolean"], ["%p", "Pointer address"], ["%w", "Wrap an error with fmt.Errorf"]
  ]],
  ["conventional-commit-reference", "Conventional commit reference", "约定式提交速查", [["Type", "类型"], ["Use", "用途"]], [
    ["feat", "A new feature"], ["fix", "A bug fix"], ["docs", "Documentation only"], ["refactor", "Code change without feature or fix"],
    ["test", "Tests"], ["build", "Build system or dependencies"], ["ci", "Continuous integration"], ["chore", "Maintenance"], ["perf", "Performance improvement"]
  ]],
  ["css-property-reference", "CSS property reference", "CSS 属性速查", [["Property", "属性"], ["Example", "示例"]], [
    ["display", "display: grid"], ["position", "position: sticky"], ["inset", "inset: 0 auto 0 0"], ["z-index", "z-index: 10"],
    ["container-type", "container-type: inline-size"], ["aspect-ratio", "aspect-ratio: 16 / 9"], ["clamp()", "font-size: clamp(1rem, 2vw, 2rem)"],
    ["color-mix()", "color-mix(in srgb, red 30%, white)"], ["backdrop-filter", "backdrop-filter: blur(12px)"], ["scrollbar-gutter", "scrollbar-gutter: stable"]
  ]],
  ["sql-isolation-reference", "SQL isolation level reference", "SQL 隔离级别速查", [["Level", "级别"], ["Common behavior", "常见行为"]], [
    ["READ UNCOMMITTED", "May see uncommitted rows"], ["READ COMMITTED", "Prevents dirty reads"], ["REPEATABLE READ", "Stable reads within a transaction"],
    ["SERIALIZABLE", "Behaves as if transactions ran sequentially"], ["MVCC", "Readers use a snapshot while writers create new versions"]
  ]],
  ["glob-syntax-reference", "Glob syntax reference", "Glob 语法速查", [["Pattern", "模式"], ["Meaning", "含义"]], [
    ["*", "Any characters except a path separator or /"], ["**", "Zero or more directories"], ["?", "Any single character"],
    ["[abc]", "One character from the set"], ["[!abc]", "One character not in the set"], ["{a,b}", "One of the listed strings"],
    ["src/**/*.ts", "Every TypeScript file below src"], ["**/*.test.*", "Every test file in every directory"]
  ]],
  ["markdown-syntax-reference", "Markdown syntax reference", "Markdown 语法速查", [["Feature", "功能"], ["Syntax", "语法"]], [
    ["Heading", "# Heading"], ["Bold", "**bold**"], ["Italic", "*italic*"], ["Link", "[label](https://example.com)"],
    ["Image", "![alt](image.png)"], ["Code", "`code`"], ["Fenced code", "```js ... ```"], ["Task list", "- [x] done"], ["Table", "| A | B |\\n|---|---|"]
  ]]
];
for (const [id, en, zh, headers, rows] of devReferences) {
  reference({
    category: "development",
    pluginId: id,
    en,
    zh,
    descEn: `Search a compact offline reference for ${en.toLowerCase()}.`,
    descZh: `离线搜索${zh}。`,
    headers,
    rows
  });
}

const devTemplates = [
  ["license-generator", "License notice generator", "许可证声明生成器", `MIT License

Copyright (c) {{year}} {{author}}

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software.`, [TF("year", "Year", "年份", "2027"), TF("author", "Copyright holder", "版权所有者", "Your Name")]],
  ["readme-generator", "README scaffold generator", "README 脚手架生成器", `# {{project}}

{{description}}

## Features

- {{feature1}}
- {{feature2}}

## Installation

\`\`\`bash
{{install}}
\`\`\`

## License

{{license}}`, [TF("project", "Project name", "项目名称", "my-project"), AF("description", "Description", "项目描述", "A concise project description."), TF("feature1", "Feature 1", "功能 1", "Fast"), TF("feature2", "Feature 2", "功能 2", "Portable"), TF("install", "Install command", "安装命令", "npm install my-project"), TF("license", "License", "许可证", "MIT")]],
  ["gitignore-generator", "Gitignore starter generator", "Gitignore 起始模板", `# Dependencies
node_modules/
__pycache__/

# Build output
dist/
build/
coverage/

# Local configuration
.env
.env.local
*.local

# Editors
.idea/
.vscode/
*.swp`, []],
  ["dockerfile-generator", "Dockerfile generator", "Dockerfile 生成器", `FROM {{base}}
WORKDIR /app
COPY . .
RUN {{install}}
EXPOSE {{port}}
CMD {{start}}`, [TF("base", "Base image", "基础镜像", "node:22-alpine"), TF("install", "Install command", "安装命令", "npm ci"), NF("port", "Expose port", "暴露端口", 3000, 1, 65535), TF("start", "Start command", "启动命令", '["npm","start"]')]],
  ["nginx-location-generator", "Nginx location generator", "Nginx location 配置生成器", `location {{path}} {
  proxy_pass {{upstream}};
  proxy_set_header Host $host;
  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  proxy_set_header X-Forwarded-Proto $scheme;
}`, [TF("path", "Path", "路径", "/api/"), TF("upstream", "Upstream", "上游地址", "http://127.0.0.1:8080")]],
  ["curl-command-generator", "curl command generator", "curl 命令生成器", `curl -X {{method}} \\
  -H "Content-Type: {{contentType}}" \\
  -H "Authorization: Bearer {{token}}" \\
  --data '{{body}}' \\
  "{{url}}"`, [SF("method", "Method", "方法", "POST", [["GET", "GET", "GET"], ["POST", "POST", "POST"], ["PUT", "PUT", "PUT"], ["PATCH", "PATCH", "PATCH"], ["DELETE", "DELETE", "DELETE"]]), TF("url", "URL", "URL", "https://api.example.com/items"), TF("contentType", "Content type", "内容类型", "application/json"), TF("token", "Token", "令牌", "YOUR_TOKEN"), AF("body", "Body", "请求体", '{"name":"example"}')]],
  ["fetch-request-generator", "Fetch request generator", "Fetch 请求生成器", `const response = await {{api}}({{url}}, {
  method: "{{method}}",
  headers: { "Content-Type": "{{contentType}}" },
  body: JSON.stringify({{body}})
});
if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
const data = await response.json();`, [TF("api", "Request function", "请求函数", "fetch"), TF("url", "URL", "URL", "https://api.example.com/items"), SF("method", "Method", "方法", "POST", [["GET", "GET", "GET"], ["POST", "POST", "POST"], ["PUT", "PUT", "PUT"], ["DELETE", "DELETE", "DELETE"]]), TF("contentType", "Content type", "内容类型", "application/json"), TF("body", "Body", "请求体", "{ name: 'example' }")]],
  ["jsdoc-generator", "JSDoc block generator", "JSDoc 注释生成器", `/**
 * {{summary}}
 * @param {{{{type}}}} {{name}} - {{description}}
 * @returns {{returnType}} {{returnDescription}}
 */`, [TF("summary", "Summary", "摘要", "Calculate a total"), TF("name", "Parameter name", "参数名", "items"), TF("type", "Parameter type", "参数类型", "string[]"), TF("description", "Parameter description", "参数说明", "Values to process"), TF("returnType", "Return type", "返回类型", "number"), TF("returnDescription", "Return description", "返回说明", "The calculated total")]],
  ["python-docstring-generator", "Python docstring generator", "Python 文档字符串生成器", `def {{name}}({{params}}):
    """{{summary}}

    Args:
{{args}}
    Returns:
        {{returns}}
    """`, [TF("name", "Function name", "函数名", "calculate"), TF("params", "Parameters", "参数列表", "value, factor"), TF("summary", "Summary", "摘要", "Calculate a scaled value."), TF("args", "Argument lines", "参数说明行", "        value: Input value.\\n        factor: Multiplication factor."), TF("returns", "Return description", "返回值说明", "The scaled value.")]],
  ["conventional-commit-generator", "Conventional commit generator", "约定式提交生成器", `{{type}}({{scope}}): {{summary}}

{{body}}

{{footer}}`, [SF("type", "Type", "类型", "feat", [["feat", "feat", "feat"], ["fix", "fix", "fix"], ["docs", "docs", "docs"], ["refactor", "refactor", "refactor"], ["test", "test", "test"], ["chore", "chore", "chore"]]), TF("scope", "Scope", "作用域", "catalog"), TF("summary", "Summary", "摘要", "add tool reference"), AF("body", "Body", "正文", "Explain the motivation and behavior."), TF("footer", "Footer", "页脚", "Refs: VXIA-15")]],
  ["pull-request-template", "Pull request description generator", "PR 描述生成器", `## Summary

{{summary}}

## Changes

- {{change1}}
- {{change2}}

## Verification

- [ ] \`{{check1}}\`
- [ ] \`{{check2}}\`

## Risks

{{risks}}`, [AF("summary", "Summary", "概述", "Describe the outcome."), TF("change1", "Change 1", "改动 1", "Update implementation"), TF("change2", "Change 2", "改动 2", "Add tests"), TF("check1", "Check 1", "检查 1", "npm test"), TF("check2", "Check 2", "检查 2", "npm run build"), AF("risks", "Risks", "风险", "Low risk.")]],
  ["bug-issue-template", "Bug report generator", "缺陷报告生成器", `## Expected

{{expected}}

## Actual

{{actual}}

## Steps

1. {{step1}}
2. {{step2}}
3. {{step3}}

## Environment

{{environment}}`, [AF("expected", "Expected behavior", "预期行为", "The operation completes successfully."), AF("actual", "Actual behavior", "实际行为", "The operation returns an error."), TF("step1", "Step 1", "步骤 1", "Open the tool"), TF("step2", "Step 2", "步骤 2", "Enter valid input"), TF("step3", "Step 3", "步骤 3", "Submit the form"), TF("environment", "Environment", "环境", "Browser: Chrome 130")]],
  ["feature-issue-template", "Feature request generator", "功能需求生成器", `## Problem

{{problem}}

## Proposed solution

{{solution}}

## Acceptance criteria

- {{criterion1}}
- {{criterion2}}
- {{criterion3}}`, [AF("problem", "Problem", "问题", "Users need to compare two values."), AF("solution", "Proposed solution", "建议方案", "Add a local comparison tool."), TF("criterion1", "Criterion 1", "验收标准 1", "Runs without network access"), TF("criterion2", "Criterion 2", "验收标准 2", "Supports bilingual UI"), TF("criterion3", "Criterion 3", "验收标准 3", "Includes unit tests")]],
  ["changelog-entry-template", "Changelog entry generator", "变更日志条目生成器", `## {{version}} - {{date}}

### Added

- {{added}}

### Changed

- {{changed}}

### Fixed

- {{fixed}}`, [TF("version", "Version", "版本", "1.1.0"), DF("date", "Date", "日期", "2027-01-01"), TF("added", "Added", "新增", "New browser-local utilities."), TF("changed", "Changed", "变更", "Improved keyboard navigation."), TF("fixed", "Fixed", "修复", "Corrected edge-case validation.")]],
  ["api-endpoint-template", "API endpoint documentation generator", "API 端点文档生成器", `### {{method}} {{path}}

{{summary}}

**Request**

\`\`\`json
{{request}}
\`\`\`

**Response**

\`\`\`json
{{response}}
\`\`\``, [SF("method", "Method", "方法", "GET", [["GET", "GET", "GET"], ["POST", "POST", "POST"], ["PUT", "PUT", "PUT"], ["DELETE", "DELETE", "DELETE"]]), TF("path", "Path", "路径", "/api/items"), TF("summary", "Summary", "摘要", "List available items."), AF("request", "Request example", "请求示例", "{}"), AF("response", "Response example", "响应示例", '{"items":[]}')]],
  ["graphql-query-template", "GraphQL query generator", "GraphQL 查询生成器", `query {{name}} {
  {{field}}({{arguments}}) {
    {{selection}}
  }
}`, [TF("name", "Operation name", "操作名", "GetItems"), TF("field", "Root field", "根字段", "items"), TF("arguments", "Arguments", "参数", "limit: 20"), TF("selection", "Selection", "选择字段", "id\\n    name")]],
  ["sql-create-table-template", "SQL CREATE TABLE generator", "SQL 建表语句生成器", `CREATE TABLE {{table}} (
  id BIGSERIAL PRIMARY KEY,
  {{columns}}
);`, [TF("table", "Table name", "表名", "items"), AF("columns", "Columns", "字段", "name TEXT NOT NULL,\n  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()")]],
  ["mermaid-flowchart-template", "Mermaid flowchart generator", "Mermaid 流程图生成器", `flowchart {{direction}}
  {{start}}["{{startLabel}}"] --> {{decision}}{"{{decisionLabel}}"}
  {{decision}} -->|Yes| {{yes}}["{{yesLabel}}"]
  {{decision}} -->|No| {{no}}["{{noLabel}}"]`, [SF("direction", "Direction", "方向", "TD", [["TD", "Top down", "从上到下"], ["LR", "Left to right", "从左到右"]]), TF("start", "Start ID", "开始节点 ID", "A"), TF("startLabel", "Start label", "开始标签", "Start"), TF("decision", "Decision ID", "判断节点 ID", "B"), TF("decisionLabel", "Decision label", "判断标签", "Valid?"), TF("yes", "Yes ID", "是节点 ID", "C"), TF("yesLabel", "Yes label", "是标签", "Continue"), TF("no", "No ID", "否节点 ID", "D"), TF("noLabel", "No label", "否标签", "Fix input")]],
  ["mermaid-sequence-template", "Mermaid sequence diagram generator", "Mermaid 时序图生成器", `sequenceDiagram
  participant {{actor1}} as {{label1}}
  participant {{actor2}} as {{label2}}
  {{actor1}}->>{{actor2}}: {{message1}}
  {{actor2}}-->>{{actor1}}: {{message2}}`, [TF("actor1", "Actor 1 ID", "参与者 1 ID", "User"), TF("label1", "Actor 1 label", "参与者 1 名称", "User"), TF("actor2", "Actor 2 ID", "参与者 2 ID", "App"), TF("label2", "Actor 2 label", "参与者 2 名称", "Application"), TF("message1", "Request", "请求", "Submit request"), TF("message2", "Response", "响应", "Return result")]],
  ["makefile-template", "Makefile starter generator", "Makefile 起始模板", `.PHONY: check build

check:
	{{check}}

build:
	{{build}}`, [TF("check", "Check command", "检查命令", "npm test"), TF("build", "Build command", "构建命令", "npm run build")]],
  ["editorconfig-template", "EditorConfig starter generator", "EditorConfig 起始模板", `root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
indent_style = {{indent}}
indent_size = {{size}}
trim_trailing_whitespace = true`, [SF("indent", "Indent style", "缩进方式", "space", [["space", "Spaces", "空格"], ["tab", "Tabs", "制表符"]]), NF("size", "Indent size", "缩进大小", 2, 1, 8)]]
];
for (const [id, en, zh, template, fields] of devTemplates) {
  templateTool({
    category: "development",
    pluginId: id,
    en,
    zh,
    descEn: `Fill a locally generated ${en.toLowerCase()} from reusable fields.`,
    descZh: `通过字段在本地生成${zh}。`,
    template,
    fields
  });
}

const devTextTools = [
  ["code-line-numberer", "Code line numberer", "代码行号添加器", "number-lines", [AF("input", "Input", "输入", "first line\nsecond line"), NF("start", "Start at", "起始编号", 1, 0, 1000000), TF("separator", "Separator", "分隔符", ". "), NF("padding", "Zero padding", "补零位数", 0, 0, 12)]],
  ["code-indentation-adder", "Code indentation adder", "代码缩进添加器", "indent", [AF("input", "Input", "输入", "if (ready) {\nrun();\n}"), TF("prefix", "Prefix", "前缀", "  ")]],
  ["code-indentation-remover", "Code indentation remover", "代码缩进移除器", "unindent", [AF("input", "Input", "输入", "    const value = 1;\n    return value;"), NF("count", "Spaces to remove", "移除空格数", 4, 1, 16)]],
  ["code-regex-line-filter", "Regex line filter", "正则行筛选器", "filter-lines", [AF("input", "Input", "输入", "const alpha = 1;\nlet beta = 2;\nconst gamma = 3;"), TF("term", "Pattern", "模式", "^const"), SF("mode", "Match mode", "匹配方式", "regex", [["text", "Plain text", "普通文本"], ["regex", "Regular expression", "正则表达式"]]), BF("invert", "Invert matches", "反向匹配"), BF("caseSensitive", "Case sensitive", "区分大小写")]],
  ["code-regex-replacer", "Regex code replacer", "正则代码替换器", "replace", [AF("input", "Input", "输入", "const oldName = oldName + 1;"), TF("find", "Find", "查找", "oldName"), TF("replacement", "Replacement", "替换", "newName"), TF("flags", "Flags", "标志", "g"), BF("useRegex", "Use regular expression", "使用正则表达式", true)]],
  ["code-whitespace-normalizer", "Code whitespace normalizer", "代码空白规范化器", "normalize-spaces", [AF("input", "Input", "输入", "  function   demo()   {\n\n\n    return  1;\n  }")]],
  ["code-occurrence-counter", "Code occurrence counter", "代码出现次数统计", "count-occurrences", [AF("input", "Input", "输入", "foo bar foo baz foo"), TF("term", "Text to count", "要统计的文本", "foo"), BF("caseSensitive", "Case sensitive", "区分大小写")]],
  ["html-tag-stripper", "HTML tag stripper", "HTML 标签移除器", "strip-html", [AF("input", "HTML input", "HTML 输入", "<h1>Hello</h1><p>Local tools &amp; privacy.</p>")]],
  ["quoted-lines-shuffler", "Quoted line shuffler", "引号文本打乱器", "shuffle-lines", [AF("input", "Input", "输入", "first\nsecond\nthird\nfourth")]],
  ["long-line-filter", "Line length filter", "按行长度筛选器", "line-length-filter", [AF("input", "Input", "输入", "short\na medium length line\nan extremely long line of text"), NF("min", "Minimum length", "最小长度", 0, 0, 100000), NF("max", "Maximum length", "最大长度", 80, 0, 100000)]]
];
for (const [id, en, zh, operation, fields] of devTextTools) {
  textTool({
    category: "development",
    pluginId: id,
    en,
    zh,
    descEn: `Process source text with a local ${en.toLowerCase()} operation.`,
    descZh: `在浏览器本地完成${zh}操作。`,
    operation,
    fields
  });
}

const devCodeTools = [
  ["javascript-string-escaper", "JavaScript string escaper", "JavaScript 字符串转义器", "js-escape", [AF("input", "Input", "输入", 'Hello "world"\nPath: C:\\tools')]],
  ["javascript-string-unescaper", "JavaScript string unescaper", "JavaScript 字符串反转义器", "js-unescape", [AF("input", "Escaped input", "转义输入", 'Hello \\"world\\"\\nPath: C:\\\\tools')]],
  ["ini-to-json-developer", "INI to JSON for configuration", "配置 INI 转 JSON", "ini-json", [AF("input", "INI input", "INI 输入", "[server]\nhost = localhost\nport = 8080")]],
  ["json-to-ini-developer", "JSON to INI configuration", "JSON 转 INI 配置", "json-ini", [AF("input", "JSON input", "JSON 输入", '{"server":{"host":"localhost","port":8080}}')]],
  ["dotenv-key-viewer", "Dotenv key viewer", "Dotenv 配置查看器", "dotenv-json", [AF("input", "Dotenv input", "Dotenv 输入", "# Local values\nAPP_ENV=development\nPORT=8080\nAPP_NAME=\"OmniTools\"")]],
  ["configuration-csv-statistics", "CSV structure analyzer", "CSV 结构分析器", "csv-stats", [AF("input", "CSV input", "CSV 输入", "name,port\nalpha,8080\nbeta,8081")]]
];
for (const [id, en, zh, operation, fields] of devCodeTools) {
  const engine = ["js-escape", "js-unescape"].includes(operation) ? "codec" : "data";
  add({
    category: "development",
    pluginId: id,
    en,
    zh,
    descEn: `Use a focused local utility for ${en.toLowerCase()}.`,
    descZh: `在本地完成${zh}。`,
    engine,
    config: { operation },
    fields
  });
}

// Text: transformations, extraction, line processing, and frequency analysis.
const textCases = [
  ["texte-case-lower", "text-case-lower", "Lowercase text converter", "转小写", "case", "lower"],
  ["text-case-upper", "text-case-upper", "Uppercase text converter", "转大写", "case", "upper"],
  ["text-case-title", "text-case-title", "Title case converter", "标题大小写转换", "case", "title"],
  ["text-case-sentence", "text-case-sentence", "Sentence case converter", "句首大写转换", "case", "sentence"],
  ["text-case-camel", "text-case-camel", "camelCase converter", "camelCase 转换", "case", "camel"],
  ["text-case-pascal", "text-case-pascal", "PascalCase converter", "PascalCase 转换", "case", "pascal"],
  ["text-case-snake", "text-case-snake", "snake_case converter", "snake_case 转换", "case", "snake"],
  ["text-case-kebab", "text-case-kebab", "kebab-case converter", "kebab-case 转换", "case", "kebab"],
  ["text-case-constant", "text-case-constant", "CONSTANT_CASE converter", "CONSTANT_CASE 转换", "case", "constant"],
  ["text-case-dot", "text-case-dot", "dot.case converter", "dot.case 转换", "case", "dot"]
];
for (const [, id, en, zh, operation, mode] of textCases) {
  textTool({
    category: "text",
    pluginId: id,
    en,
    zh,
    descEn: `Convert text into ${mode} form without sending it anywhere.`,
    descZh: `在浏览器本地将文本转换为 ${mode} 格式。`,
    operation,
    fields: [AF("input", "Text", "文本", "Hello local tools world"), SF("mode", "Conversion", "转换方式", mode, [[mode, mode, mode]])]
  });
}

const textLineTools = [
  ["text-sort-lines", "line-sort-alpha", "Alphabetical line sorter", "文本按字母排序", "Ascending or descending alphabetical line sorting.", "sort-lines", [SF("mode", "Sort order", "排序方式", "az", [["az", "A → Z", "A → Z"], ["za", "Z → A", "Z → A"], ["length-asc", "Short → long", "短 → 长"], ["length-desc", "Long → short", "长 → 短"], ["az-numeric", "Natural A → Z", "自然 A → Z"], ["za-numeric", "Natural Z → A", "自然 Z → A"]]), BF("unique", "Remove duplicates", "去除重复项"), BF("caseSensitive", "Case sensitive", "区分大小写")]],
  ["text-sort-lines-numeric", "line-sort-numeric", "Numeric line sorter", "文本按数值排序", "Sort numeric lines naturally.", "sort-lines", [SF("mode", "Sort order", "排序方式", "az-numeric", [["az-numeric", "Small → large", "小 → 大"], ["za-numeric", "Large → small", "大 → 小"]]), BF("unique", "Remove duplicates", "去除重复项")]],
  ["text-dedupe-lines", "line-dedupe", "Duplicate line remover", "文本行去重", "Remove repeated lines while preserving first appearance.", "dedupe-lines", [BF("caseSensitive", "Case sensitive", "区分大小写", true)]],
  ["text-reverse-lines", "line-reverse", "Line order reverser", "文本行逆序", "Reverse the order of lines.", "reverse-lines", []],
  ["text-trim-lines", "line-trim", "Line whitespace trimmer", "文本行首尾空白清理", "Trim leading and trailing whitespace on every line.", "trim-lines", []],
  ["text-remove-empty-lines", "blank-line-remover", "Blank line remover", "空行移除器", "Remove empty and whitespace-only lines.", "remove-empty-lines", []],
  ["text-number-lines", "line-numberer", "Text line numberer", "文本添加行号", "Prefix every line with a configurable number.", "number-lines", [NF("start", "Start at", "起始编号", 1, 0, 1000000), TF("separator", "Separator", "分隔符", ". "), NF("padding", "Zero padding", "补零位数", 0, 0, 12)]],
  ["text-wrap-lines", "line-wrapper", "Line wrapper", "文本自动换行", "Wrap long lines at a fixed character width.", "wrap-lines", [NF("width", "Width", "宽度", 40, 1, 1000)]],
  ["text-shuffle-lines", "line-shuffler", "Line shuffler", "文本行随机打乱", "Randomly reorder lines.", "shuffle-lines", []],
  ["text-join-lines", "line-joiner", "Line joiner", "文本行合并", "Join lines with a chosen delimiter.", "join-lines", [TF("delimiter", "Delimiter", "分隔符", ", ")]]
];
for (const [, id, en, zh, desc, operation, fields] of textLineTools) {
  textTool({
    category: "text",
    pluginId: id,
    en,
    zh,
    descEn: `${desc} Processing stays in the browser.`,
    descZh: `${zh}，全部处理均在浏览器本地完成。`,
    operation,
    fields: [AF("input", "Text", "文本", "alpha\nbeta\nalpha\n42\n7"), ...fields]
  });
}

const extractTypes = [
  ["email", "email-address-extractor", "Email address extractor", "邮箱地址提取器"],
  ["url", "url-extractor", "URL extractor", "URL 提取器"],
  ["number", "number-extractor", "Number extractor", "数字提取器"],
  ["ipv4", "ipv4-extractor", "IPv4 address extractor", "IPv4 地址提取器"],
  ["date", "date-extractor", "Date extractor", "日期提取器"],
  ["uuid", "uuid-extractor", "UUID extractor", "UUID 提取器"],
  ["hashtag", "hashtag-extractor", "Hashtag extractor", "话题标签提取器"],
  ["mention", "mention-extractor", "Mention extractor", "提及提取器"]
];
for (const [type, id, en, zh] of extractTypes) {
  textTool({
    category: "text",
    pluginId: id,
    en,
    zh,
    descEn: `Extract ${type} values from mixed text.`,
    descZh: `从混合文本中提取 ${type} 内容。`,
    operation: "extract",
    fields: [
      AF("input", "Text", "文本", "Contact dev@example.com, visit https://example.com and mention @local_tools."),
      SF("type", "Extraction type", "提取类型", type, [[type, type, type]]),
      BF("unique", "Unique results only", "仅保留不重复项"),
      TF("separator", "Line separator", "分隔符", "\n")
    ]
  });
}

textTool({
  category: "text",
  pluginId: "literal-text-replacer",
  en: "Literal text replacer",
  zh: "文本精确替换器",
  descEn: "Replace every exact occurrence of a string across text.",
  descZh: "在文本中精确替换所有指定字符串。",
  operation: "replace",
  fields: [AF("input", "Text", "文本", "alpha beta alpha"), TF("find", "Find", "查找", "alpha"), TF("replacement", "Replace with", "替换为", "gamma")]
});
textTool({
  category: "text",
  pluginId: "regex-text-replacer",
  en: "Regular expression text replacer",
  zh: "正则文本替换器",
  descEn: "Replace regular-expression matches in local text.",
  descZh: "在本地文本中替换正则表达式匹配项。",
  operation: "replace",
  fields: [AF("input", "Text", "文本", "order-123 order-456"), TF("find", "Pattern", "模式", "\\d+"), TF("replacement", "Replace with", "替换为", "#"), TF("flags", "Flags", "标志", "g"), BF("useRegex", "Regular expression", "使用正则表达式", true)]
});
textTool({
  category: "text",
  pluginId: "regex-match-counter",
  en: "Regex match counter",
  zh: "正则匹配计数器",
  descEn: "Count all matches of a regular expression in text.",
  descZh: "统计正则表达式在文本中的匹配次数。",
  operation: "count-occurrences",
  fields: [AF("input", "Text", "文本", "id=10 id=20 id=30"), TF("term", "Pattern", "模式", "id=\\d+"), BF("caseSensitive", "Case sensitive", "区分大小写"), BF("useRegex", "Regular expression", "使用正则表达式", true)]
});
textTool({
  category: "text",
  pluginId: "word-frequency-counter",
  en: "Word frequency counter",
  zh: "词频统计器",
  descEn: "Rank the most frequent words in local text.",
  descZh: "统计并排序本地文本中的高频词。",
  operation: "word-frequency",
  fields: [AF("input", "Text", "文本", "local tools keep private text local and keep tools useful")]
});
textTool({
  category: "text",
  pluginId: "character-frequency-counter",
  en: "Character frequency counter",
  zh: "字符频率统计器",
  descEn: "Rank the most frequent non-whitespace characters.",
  descZh: "统计非空白字符出现频率并排序。",
  operation: "char-frequency",
  fields: [AF("input", "Text", "文本", "abracadabra")]
});
textTool({
  category: "text",
  pluginId: "text-space-normalizer",
  en: "Text whitespace normalizer",
  zh: "文本空白规范化器",
  descEn: "Normalize repeated spaces, blank lines, and newlines.",
  descZh: "规范化重复空格、空行和换行。",
  operation: "normalize-spaces",
  fields: [AF("input", "Text", "文本", "  Too   many    spaces  \n\n\nnext paragraph  ")]
});
textTool({
  category: "text",
  pluginId: "text-line-filter",
  en: "Text line filter",
  zh: "文本行筛选器",
  descEn: "Keep or remove lines matching a term or regular expression.",
  descZh: "按关键词或正则表达式保留或移除文本行。",
  operation: "filter-lines",
  fields: [AF("input", "Text", "文本", "apple\nbanana\napricot\nblueberry"), TF("term", "Search", "搜索", "^a"), SF("mode", "Mode", "模式", "regex", [["text", "Text", "文本"], ["regex", "Regex", "正则"]]), BF("invert", "Invert", "反向"), BF("caseSensitive", "Case sensitive", "区分大小写")]
});

// Data: structured formats, JSON transforms, CSV operations, and configuration parsing.
const dataSpecs = [
  ["json-typescript-generator", "JSON to TypeScript generator", "JSON 转 TypeScript", "json-typescript", "AF", '{"id":1,"name":"alpha","tags":["local"],"active":true}'],
  ["json-go-struct-generator", "JSON to Go struct generator", "JSON 转 Go 结构体", "json-go", "AF", '{"id":1,"name":"alpha","active":true}'],
  ["json-rust-struct-generator", "JSON to Rust struct generator", "JSON 转 Rust 结构体", "json-rust", "AF", '{"id":1,"name":"alpha","active":true}'],
  ["json-java-record-generator", "JSON to Java record generator", "JSON 转 Java Record", "json-java", "AF", '{"id":1,"name":"alpha","active":true}'],
  ["json-python-model-generator", "JSON to Python model generator", "JSON 转 Python 模型", "json-python", "AF", '{"id":1,"name":"alpha","active":true}'],
  ["json-sql-table-generator", "JSON to SQL table generator", "JSON 转 SQL 建表语句", "json-sql-table", "AF", '{"id":1,"name":"alpha","active":true}'],
  ["json-sql-insert-generator", "JSON to SQL insert generator", "JSON 转 SQL 插入语句", "json-sql-insert", "AF", '[{"name":"alpha","active":true},{"name":"beta","active":false}]'],
  ["json-schema-inferrer", "JSON Schema inferrer", "JSON Schema 推断器", "json-schema", "AF", '{"id":1,"name":"alpha","tags":["local"]}'],
  ["json-sample-generator", "JSON sample generator", "JSON 示例数据生成器", "json-sample", "AF", '{"id":1,"name":"alpha","active":true,"tags":["local"]}'],
  ["json-flattener", "JSON flattener", "JSON 扁平化", "json-flatten", "AF", '{"user":{"name":"Alex","roles":["admin","editor"]}}'],
  ["json-unflattener", "JSON unflattener", "JSON 还原嵌套对象", "json-unflatten", "AF", '{"user.name":"Alex","user.roles[0]":"admin","user.roles[1]":"editor"}'],
  ["json-deep-merge", "JSON deep merge", "JSON 深度合并", "json-merge", "AF", '{"user":{"name":"Alex","roles":["admin"]},"active":true}'],
  ["json-path-query", "JSON path query", "JSON 路径查询", "json-query", "AF", '{"users":[{"name":"Alex"},{"name":"Sam"}]}'],
  ["json-pointer-lookup", "JSON Pointer lookup", "JSON Pointer 查询", "json-pointer", "AF", '{"users":[{"name":"Alex"},{"name":"Sam"}]}'],
  ["json-key-sorter", "JSON key sorter", "JSON 键名排序器", "json-sort-keys", "AF", '{"z":1,"a":2,"nested":{"y":1,"b":2}}'],
  ["json-structure-analyzer", "JSON structure analyzer", "JSON 结构分析器", "json-size", "AF", '{"users":[{"name":"Alex"},{"name":"Sam"}],"count":2}'],
  ["json-string-escaper", "JSON string escaper", "JSON 字符串转义器", "json-escape", "AF", 'Hello "JSON"\nSecond line'],
  ["json-string-unescaper", "JSON string unescaper", "JSON 字符串反转义器", "json-unescape", "AF", 'Hello \\"JSON\\"\\nSecond line'],
  ["json-query-string-converter", "JSON query string converter", "JSON 转查询字符串", "json-query-string", "AF", '{"q":"local tools","tag":["private","fast"],"page":2}'],
  ["csv-json-converter", "CSV to JSON converter", "CSV 转 JSON", "csv-json", "AF", 'name,score\nAlex,92\nSam,88'],
  ["csv-tsv-converter", "CSV to TSV converter", "CSV 转 TSV", "csv-tsv", "AF", 'name,score\nAlex,92\nSam,88'],
  ["tsv-csv-converter", "TSV to CSV converter", "TSV 转 CSV", "tsv-csv", "AF", 'name\tscore\nAlex\t92\nSam\t88'],
  ["csv-column-selector", "CSV column selector", "CSV 列筛选器", "csv-select", "AF", 'name,score,team\nAlex,92,core\nSam,88,design'],
  ["csv-row-filter", "CSV row filter", "CSV 行筛选器", "csv-filter", "AF", 'name,team,score\nAlex,core,92\nSam,design,88\nTaylor,core,95'],
  ["csv-row-sorter", "CSV row sorter", "CSV 行排序器", "csv-sort", "AF", 'name,score\nSam,88\nAlex,92\nTaylor,95'],
  ["csv-deduplicate", "CSV deduplicator", "CSV 去重器", "csv-dedupe", "AF", 'email,name\nsam@example.com,Sam\nsam@example.com,Sam Duplicate\nalex@example.com,Alex'],
  ["csv-markdown-converter", "CSV to Markdown table", "CSV 转 Markdown 表格", "csv-markdown", "AF", 'name,score\nAlex,92\nSam,88'],
  ["markdown-table-csv-converter", "Markdown table to CSV", "Markdown 表格转 CSV", "markdown-csv", "AF", '| name | score |\n| --- | --- |\n| Alex | 92 |\n| Sam | 88 |'],
  ["jsonl-json-converter", "JSON Lines to JSON", "JSON Lines 转 JSON", "jsonl-json", "AF", '{"id":1,"name":"alpha"}\n{"id":2,"name":"beta"}'],
  ["json-jsonl-converter", "JSON to JSON Lines", "JSON 转 JSON Lines", "json-jsonl", "AF", '[{"id":1,"name":"alpha"},{"id":2,"name":"beta"}]']
];
for (const [id, en, zh, operation, , sample] of dataSpecs) {
  const fields = [AF("input", "Input", "输入", sample)];
  if (operation === "json-merge") fields.push(AF("second", "Second JSON object", "第二个 JSON 对象", '{"user":{"roles":["editor"]}}'));
  if (operation === "json-query") fields.push(TF("path", "Path", "路径", "users[1].name"));
  if (operation === "json-pointer") fields.push(TF("path", "JSON Pointer", "JSON Pointer", "/users/0/name"));
  if (operation === "csv-select") fields.push(TF("columns", "Columns", "列名", "name,score"));
  if (operation === "csv-filter") fields.push(TF("column", "Column", "列名", "team"), TF("term", "Contains", "包含", "core"), BF("invert", "Invert", "反向"));
  if (operation === "csv-sort") fields.push(TF("column", "Column", "列名", "score"), BF("numeric", "Numeric sort", "按数值排序", true), BF("reverse", "Reverse", "逆序"));
  if (operation === "csv-dedupe") fields.push(TF("column", "Column", "列名", "email"), BF("fullRow", "Use full row", "按整行去重"));
  dataTool({
    category: "data",
    pluginId: id,
    en,
    zh,
    descEn: `Convert or inspect structured data with a browser-local ${en.toLowerCase()}.`,
    descZh: `在浏览器本地完成${zh}。`,
    operation,
    fields
  });
}

// Converters: focused unit converters with explicit base-unit factors.
const U = (id, en, zh, factor, symbol, offset = 0) => ({
  id,
  label: C(en, zh),
  factor,
  symbol,
  ...(offset ? { offset } : {})
});

function unitTool({ id, en, zh, descEn, descZh, units, from, to }) {
  add({
    category: "converter",
    pluginId: id,
    en,
    zh,
    descEn,
    descZh,
    engine: "unit",
    fields: [
      NF("value", "Value", "数值", 1, undefined, undefined, "any"),
      SF("from", "From unit", "源单位", from, units.map((unit) => [unit.id, unit.label.en, unit.label.zh])),
      SF("to", "To unit", "目标单位", to, units.map((unit) => [unit.id, unit.label.en, unit.label.zh]))
    ],
    config: { units }
  });
}

const unitConverters = [
  ["length-converter", "Length converter", "长度转换器", "Convert millimeters, meters, kilometers, inches, feet, yards, miles, and nautical miles.", [
    U("mm", "Millimeter", "毫米", 0.001, "mm"), U("cm", "Centimeter", "厘米", 0.01, "cm"), U("m", "Meter", "米", 1, "m"), U("km", "Kilometer", "千米", 1000, "km"),
    U("in", "Inch", "英寸", 0.0254, "in"), U("ft", "Foot", "英尺", 0.3048, "ft"), U("yd", "Yard", "码", 0.9144, "yd"), U("mi", "Mile", "英里", 1609.344, "mi"), U("nmi", "Nautical mile", "海里", 1852, "nmi")
  ], "m", "ft"],
  ["mass-converter", "Mass converter", "质量转换器", "Convert milligrams, grams, kilograms, tonnes, ounces, pounds, and stones.", [
    U("mg", "Milligram", "毫克", 1e-6, "mg"), U("g", "Gram", "克", 0.001, "g"), U("kg", "Kilogram", "千克", 1, "kg"), U("t", "Metric tonne", "公吨", 1000, "t"),
    U("oz", "Ounce", "盎司", 0.028349523125, "oz"), U("lb", "Pound", "磅", 0.45359237, "lb"), U("st", "Stone", "英石", 6.35029318, "st")
  ], "kg", "lb"],
  ["area-converter", "Area converter", "面积转换器", "Convert square millimeters through hectares and acres.", [
    U("mm2", "Square millimeter", "平方毫米", 1e-6, "mm²"), U("cm2", "Square centimeter", "平方厘米", 1e-4, "cm²"), U("m2", "Square meter", "平方米", 1, "m²"),
    U("km2", "Square kilometer", "平方千米", 1e6, "km²"), U("ha", "Hectare", "公顷", 10000, "ha"), U("acre", "Acre", "英亩", 4046.8564224, "ac"),
    U("ft2", "Square foot", "平方英尺", 0.09290304, "ft²"), U("yd2", "Square yard", "平方码", 0.83612736, "yd²")
  ], "m2", "ft2"],
  ["volume-converter", "Volume converter", "体积转换器", "Convert liters, cubic meters, teaspoons, cups, and US gallons.", [
    U("ml", "Milliliter", "毫升", 1e-6, "mL"), U("l", "Liter", "升", 0.001, "L"), U("m3", "Cubic meter", "立方米", 1, "m³"),
    U("tsp", "US teaspoon", "美制茶匙", 4.92892159375e-6, "tsp"), U("tbsp", "US tablespoon", "美制汤匙", 1.478676478125e-5, "tbsp"),
    U("cup", "US cup", "美制杯", 0.0002365882365, "cup"), U("gal", "US gallon", "美制加仑", 0.003785411784, "gal")
  ], "l", "gal"],
  ["speed-converter", "Speed converter", "速度转换器", "Convert meters per second, kilometers per hour, miles per hour, knots, and feet per second.", [
    U("mps", "Meters/second", "米/秒", 1, "m/s"), U("kph", "Kilometers/hour", "千米/时", 0.2777777778, "km/h"),
    U("mph", "Miles/hour", "英里/时", 0.44704, "mph"), U("knot", "Knot", "节", 0.5144444444, "kn"), U("fps", "Feet/second", "英尺/秒", 0.3048, "ft/s")
  ], "kph", "mph"],
  ["pressure-converter", "Pressure converter", "压力转换器", "Convert pascals, kilopascals, bars, psi, atmospheres, and millimeters of mercury.", [
    U("pa", "Pascal", "帕斯卡", 1, "Pa"), U("kpa", "Kilopascal", "千帕", 1000, "kPa"), U("bar", "Bar", "巴", 100000, "bar"),
    U("psi", "Pound/square inch", "磅/平方英寸", 6894.757293, "psi"), U("atm", "Atmosphere", "标准大气压", 101325, "atm"), U("mmhg", "Millimeter Hg", "毫米汞柱", 133.322368, "mmHg")
  ], "kpa", "psi"],
  ["energy-converter", "Energy converter", "能量转换器", "Convert joules, calories, kilocalories, watt-hours, kilowatt-hours, and BTU.", [
    U("j", "Joule", "焦耳", 1, "J"), U("kj", "Kilojoule", "千焦", 1000, "kJ"), U("cal", "Calorie", "卡", 4.184, "cal"),
    U("kcal", "Kilocalorie", "千卡", 4184, "kcal"), U("wh", "Watt-hour", "瓦时", 3600, "Wh"), U("kwh", "Kilowatt-hour", "千瓦时", 3.6e6, "kWh"), U("btu", "BTU", "英热单位", 1055.05585, "BTU")
  ], "kcal", "kj"],
  ["power-converter", "Power converter", "功率转换器", "Convert watts, kilowatts, horsepower, and BTU per hour.", [
    U("w", "Watt", "瓦", 1, "W"), U("kw", "Kilowatt", "千瓦", 1000, "kW"), U("hp", "Mechanical horsepower", "机械马力", 745.699872, "hp"), U("btuh", "BTU/hour", "BTU/时", 0.29307107, "BTU/h")
  ], "kw", "hp"],
  ["digital-storage-converter", "Digital storage converter", "数字存储转换器", "Convert decimal and binary byte units from bits to tebibytes.", [
    U("bit", "Bit", "比特", 0.125, "b"), U("byte", "Byte", "字节", 1, "B"), U("kb", "Kilobyte (1000)", "千字节（1000）", 1000, "kB"), U("kib", "Kibibyte (1024)", "KiB", 1024, "KiB"),
    U("mb", "Megabyte (1M)", "兆字节（1000²）", 1e6, "MB"), U("mib", "Mebibyte", "MiB", 1048576, "MiB"), U("gb", "Gigabyte", "GB", 1e9, "GB"), U("gib", "Gibibyte", "GiB", 1073741824, "GiB"), U("tb", "Terabyte", "TB", 1e12, "TB"), U("tib", "Tebibyte", "TiB", 1099511627776, "TiB")
  ], "mb", "mib"],
  ["data-rate-converter", "Data transfer rate converter", "数据传输速率转换器", "Convert bits per second, network rates, and byte rates.", [
    U("bps", "Bits/second", "比特/秒", 1, "bps"), U("kbps", "Kilobits/second", "千比特/秒", 1000, "kbps"), U("mbps", "Megabits/second", "兆比特/秒", 1e6, "Mbps"),
    U("gbps", "Gigabits/second", "吉比特/秒", 1e9, "Gbps"), U("mbs", "Megabytes/second", "MB/s", 8e6, "MB/s"), U("mibs", "Mebibytes/second", "MiB/s", 8388608, "MiB/s")
  ], "mbps", "mbs"],
  ["angle-converter", "Angle converter", "角度转换器", "Convert degrees, radians, gradians, turns, arcminutes, and arcseconds.", [
    U("deg", "Degree", "度", Math.PI / 180, "°"), U("rad", "Radian", "弧度", 1, "rad"), U("grad", "Gradian", "百分度", Math.PI / 200, "grad"),
    U("turn", "Turn", "圈", Math.PI * 2, "turn"), U("arcmin", "Arcminute", "角分", Math.PI / 10800, "′"), U("arcsec", "Arcsecond", "角秒", Math.PI / 648000, "″")
  ], "deg", "rad"],
  ["frequency-converter", "Frequency converter", "频率转换器", "Convert hertz, kilohertz, megahertz, and gigahertz.", [
    U("hz", "Hertz", "赫兹", 1, "Hz"), U("khz", "Kilohertz", "千赫", 1000, "kHz"), U("mhz", "Megahertz", "兆赫", 1e6, "MHz"), U("ghz", "Gigahertz", "吉赫", 1e9, "GHz")
  ], "mhz", "ghz"],
  ["force-converter", "Force converter", "力转换器", "Convert newtons, kilonewtons, pound-force, and kilogram-force.", [
    U("n", "Newton", "牛顿", 1, "N"), U("kn", "Kilonewton", "千牛", 1000, "kN"), U("lbf", "Pound-force", "磅力", 4.448221615, "lbf"), U("kgf", "Kilogram-force", "千克力", 9.80665, "kgf")
  ], "kn", "lbf"],
  ["torque-converter", "Torque converter", "扭矩转换器", "Convert newton-meters, pound-feet, and pound-inches.", [
    U("nm", "Newton-meter", "牛·米", 1, "N·m"), U("knm", "Kilonewton-meter", "千牛·米", 1000, "kN·m"), U("lbft", "Pound-foot", "磅·英尺", 1.355817948, "lb·ft"), U("lbin", "Pound-inch", "磅·英寸", 0.112984829, "lb·in")
  ], "nm", "lbft"],
  ["density-converter", "Density converter", "密度转换器", "Convert kilograms per cubic meter, grams per cubic centimeter, and pounds per cubic foot.", [
    U("kgm3", "kg/m³", "千克/立方米", 1, "kg/m³"), U("gcm3", "g/cm³", "克/立方厘米", 1000, "g/cm³"), U("lbft3", "lb/ft³", "磅/立方英尺", 16.0184634, "lb/ft³")
  ], "gcm3", "kgm3"],
  ["volumetric-flow-converter", "Volumetric flow converter", "体积流量转换器", "Convert cubic meters per second, liters per second, liters per minute, cubic meters per hour, and US gallons per minute.", [
    U("m3s", "m³/second", "m³/s", 1, "m³/s"), U("ls", "Liters/second", "L/s", 0.001, "L/s"), U("lmin", "Liters/minute", "L/min", 1 / 60000, "L/min"),
    U("m3h", "m³/hour", "m³/h", 1 / 3600, "m³/h"), U("gpm", "US gallons/minute", "加仑/分", 0.0000630901964, "gpm")
  ], "m3h", "gpm"],
  ["acceleration-converter", "Acceleration converter", "加速度转换器", "Convert meters, feet, and standard gravity in per-second-squared units.", [
    U("ms2", "m/s²", "米/秒²", 1, "m/s²"), U("fts2", "ft/s²", "英尺/秒²", 0.3048, "ft/s²"), U("g", "Standard gravity", "标准重力", 9.80665, "g")
  ], "ms2", "fts2"],
  ["illuminance-converter", "Illuminance converter", "照度转换器", "Convert lux, foot-candles, and phot.", [
    U("lux", "Lux", "勒克斯", 1, "lx"), U("fc", "Foot-candle", "英尺烛光", 10.7639104, "fc"), U("phot", "Phot", "辐透", 10000, "ph")
  ], "lux", "fc"],
  ["radiation-dose-converter", "Radiation dose converter", "辐射剂量转换器", "Convert gray, milligray, rad, sievert, millisievert, and rem.", [
    U("gy", "Gray", "戈瑞", 1, "Gy"), U("mgy", "Milligray", "毫戈瑞", 0.001, "mGy"), U("rad-d", "Rad", "拉德", 0.01, "rad"),
    U("sv", "Sievert", "希沃特", 1, "Sv"), U("msv", "Millisievert", "毫希沃特", 0.001, "mSv"), U("rem", "Rem", "雷姆", 0.01, "rem")
  ], "mgy", "msv"],
  ["typography-converter", "Typography converter", "排版单位转换器", "Convert pixels, points, picas, inches, centimeters, and millimeters.", [
    U("px", "Pixel (96dpi)", "像素（96dpi）", 1, "px"), U("pt", "Point", "点", 1.333333333, "pt"), U("pc", "Pica", "派卡", 16, "pc"),
    U("in-t", "Inch", "英寸", 96, "in"), U("cm-t", "Centimeter", "厘米", 37.79527559, "cm"), U("mm-t", "Millimeter", "毫米", 3.779527559, "mm")
  ], "px", "pt"],
  ["viscosity-converter", "Dynamic viscosity converter", "动力粘度转换器", "Convert pascal-seconds, millipascal-seconds, poise, and centipoise.", [
    U("pas", "Pascal-second", "帕·秒", 1, "Pa·s"), U("mpas", "Millipascal-second", "毫帕·秒", 0.001, "mPa·s"), U("p", "Poise", "泊", 0.1, "P"), U("cp", "Centipoise", "厘泊", 0.001, "cP")
  ], "pas", "cp"],
  ["electric-charge-converter", "Electric charge converter", "电荷转换器", "Convert coulombs, ampere-minutes, ampere-hours, and milliampere-hours.", [
    U("c", "Coulomb", "库仑", 1, "C"), U("amin", "Ampere-minute", "安·分", 60, "A·min"), U("ah", "Ampere-hour", "安·时", 3600, "Ah"), U("mah", "Milliampere-hour", "毫安·时", 3.6, "mAh")
  ], "mah", "ah"],
  ["voltage-converter", "Voltage converter", "电压转换器", "Convert volts, millivolts, kilovolts, and megavolts.", [
    U("v", "Volt", "伏特", 1, "V"), U("mv", "Millivolt", "毫伏", 0.001, "mV"), U("kv", "Kilovolt", "千伏", 1000, "kV"), U("megav", "Megavolt", "兆伏", 1e6, "MV")
  ], "v", "mv"],
  ["resistance-converter", "Electrical resistance converter", "电阻转换器", "Convert ohms, kilohms, megohms, and gigohms.", [
    U("ohm", "Ohm", "欧姆", 1, "Ω"), U("kohm", "Kilohm", "千欧", 1000, "kΩ"), U("mohm", "Megohm", "兆欧", 1e6, "MΩ"), U("gohm", "Gigohm", "吉欧", 1e9, "GΩ")
  ], "kohm", "ohm"],
  ["capacitance-converter", "Capacitance converter", "电容转换器", "Convert farads, millifarads, microfarads, nanofarads, and picofarads.", [
    U("f", "Farad", "法拉", 1, "F"), U("mf", "Millifarad", "毫法", 0.001, "mF"), U("uf", "Microfarad", "微法", 1e-6, "µF"), U("nf", "Nanofarad", "纳法", 1e-9, "nF"), U("pf", "Picofarad", "皮法", 1e-12, "pF")
  ], "uf", "nf"],
  ["inductance-converter", "Inductance converter", "电感转换器", "Convert henries, millihenries, microhenries, and nanohenries.", [
    U("h", "Henry", "亨利", 1, "H"), U("mh", "Millihenry", "毫亨", 0.001, "mH"), U("uh", "Microhenry", "微亨", 1e-6, "µH"), U("nh", "Nanohenry", "纳亨", 1e-9, "nH")
  ], "mh", "uh"],
  ["conductance-converter", "Electrical conductance converter", "电导转换器", "Convert siemens, millisiemens, microsiemens, and mhos.", [
    U("s", "Siemens", "西门子", 1, "S"), U("ms", "Millisiemens", "毫西门子", 0.001, "mS"), U("us", "Microsiemens", "微西门子", 1e-6, "µS"), U("mho", "Mho", "姆欧", 1, "℧")
  ], "s", "ms"],
  ["blood-glucose-converter", "Blood glucose converter", "血糖单位转换器", "Convert mmol/L and mg/dL for reference calculations only.", [
    U("mmol", "mmol/L", "毫摩尔/升", 18.0182, "mmol/L"), U("mgdl", "mg/dL", "毫克/分升", 1, "mg/dL")
  ], "mgdl", "mmol"]
];
for (const [id, en, zh, desc, units, from, to] of unitConverters) {
  unitTool({
    id,
    en,
    zh,
    descEn: desc,
    descZh: `${zh}，全部换算在浏览器本地完成。`,
    units,
    from,
    to
  });
}

// Encoding: exact binary/text codecs, intentionally separate from existing Base64 and URL tools.
const encodingSpecs = [
  ["base32-encoder", "Base32 encoder", "Base32 编码器", "base32-encode", "ABCDEFGH", "encoder"],
  ["base32-decoder", "Base32 decoder", "Base32 解码器", "base32-decode", "MZXW6====", "decoder"],
  ["base58-encoder", "Base58 encoder", "Base58 编码器", "base58-encode", "OmniTools", "encoder"],
  ["base58-decoder", "Base58 decoder", "Base58 解码器", "base58-decode", "21e2kkJ9Bxw9L", "decoder"],
  ["binary-encoder", "UTF-8 binary encoder", "UTF-8 二进制编码器", "binary-encode", "OmniTools", "encoder"],
  ["binary-decoder", "Binary decoder", "二进制解码器", "binary-decode", "01001111 01101101 01101110 01101001", "decoder"],
  ["octal-encoder", "UTF-8 octal encoder", "UTF-8 八进制编码器", "octal-encode", "OmniTools", "encoder"],
  ["octal-decoder", "Octal decoder", "八进制解码器", "octal-decode", "117 155 156 151", "decoder"],
  ["html-entity-encoder", "HTML entity encoder", "HTML 实体编码器", "html-encode", '<div class="local">&</div>', "encoder"],
  ["html-entity-decoder", "HTML entity decoder", "HTML 实体解码器", "html-decode", "&lt;div&gt;local &amp; private&lt;/div&gt;", "decoder"],
  ["unicode-escape-encoder", "Unicode escape encoder", "Unicode 转义编码器", "unicode-escape", "OmniTools 本地", "encoder"],
  ["unicode-escape-decoder", "Unicode escape decoder", "Unicode 转义解码器", "unicode-unescape", "\\u004f\\u006d\\u006e\\u0069", "decoder"],
  ["javascript-escape-encoder", "JavaScript escape encoder", "JavaScript 转义编码器", "js-escape", 'Line "one"\nline two', "encoder"],
  ["javascript-escape-decoder", "JavaScript escape decoder", "JavaScript 转义解码器", "js-unescape", 'Line \\"one\\"\\nline two', "decoder"],
  ["morse-code-encoder", "Morse code encoder", "摩尔斯电码编码器", "morse-encode", "SOS LOCAL", "encoder"]
];
for (const [id, en, zh, operation, sample, direction] of encodingSpecs) {
  codec({
    category: "encoding",
    pluginId: id,
    en,
    zh,
    descEn: `${direction === "encoder" ? "Encode" : "Decode"} text fully in the browser using ${en.replace(/ (encoder|decoder)$/i, "")}.`,
    descZh: `在浏览器本地使用${en.replace(/ (encoder|decoder)$/i, "")}处理文本。`,
    operation,
    fields: [AF("input", direction === "encoder" ? "Text to encode" : "Encoded input", direction === "encoder" ? "待编码文本" : "编码输入", sample)]
  });
}

// Security: local hashes, checksums, redaction, password analysis, and reversible ciphers.
const securitySpecs = [
  ["crc32-checksum", "CRC32 checksum", "CRC32 校验和", "crc32", "OmniTools", "Calculate a CRC32 checksum locally."],
  ["crc16-checksum", "CRC-16/CCITT checksum", "CRC-16/CCITT 校验和", "crc16", "OmniTools", "Calculate a CRC-16/CCITT checksum locally."],
  ["adler32-checksum", "Adler-32 checksum", "Adler-32 校验和", "adler32", "OmniTools", "Calculate an Adler-32 checksum locally."],
  ["fnv1a-32-checksum", "FNV-1a 32 checksum", "FNV-1a 32 校验和", "fnv1a32", "OmniTools", "Calculate a 32-bit FNV-1a checksum locally."],
  ["djb2-checksum", "DJB2 checksum", "DJB2 校验和", "djb2", "OmniTools", "Calculate a DJB2 checksum locally."],
  ["sdbm-checksum", "SDBM checksum", "SDBM 校验和", "sdbm", "OmniTools", "Calculate an SDBM checksum locally."],
  ["md5-checksum", "MD5 checksum", "MD5 校验和", "md5", "OmniTools", "Calculate an MD5 digest for quick integrity checks."],
  ["sha224-checksum", "SHA-224 checksum", "SHA-224 校验和", "sha224", "OmniTools", "Calculate a SHA-224 digest locally."],
  ["sha384-checksum", "SHA-384 checksum", "SHA-384 校验和", "sha384", "OmniTools", "Calculate a SHA-384 digest locally."],
  ["sha3-256-checksum", "SHA3-256 checksum", "SHA3-256 校验和", "sha3-256", "OmniTools", "Calculate a SHA3-256 digest locally."],
  ["ripemd160-checksum", "RIPEMD-160 checksum", "RIPEMD-160 校验和", "ripemd160", "OmniTools", "Calculate a RIPEMD-160 digest locally."],
  ["password-entropy-estimator", "Password entropy estimator", "密码熵估算器", "password-entropy", "correct-horse-battery-staple", "Estimate password entropy and strength locally."],
  ["password-policy-checker", "Password policy checker", "密码策略检查器", "password-policy", "LocalTools-2027!", "Check a password against common policy requirements."],
  ["secret-pattern-scanner", "Secret pattern scanner", "密钥模式扫描器", "secret-scan", "token=ghp_exampletokenvalue1234567890", "Scan text for common token and private-key patterns."],
  ["personal-data-scanner", "Personal data scanner", "个人数据扫描器", "pii-scan", "Contact alex@example.com or 10.0.0.12", "Detect common personal-data patterns in text."],
  ["email-address-redactor", "Email address redactor", "邮箱地址脱敏器", "email-redact", "Contact alex@example.com and sam@example.com", "Replace email addresses with a safe placeholder."],
  ["phone-number-redactor", "Phone number redactor", "电话号码脱敏器", "phone-redact", "Call +1 415 555 2671 for support", "Replace phone-like numbers with a safe placeholder."],
  ["ipv4-address-masker", "IPv4 address masker", "IPv4 地址脱敏器", "ip-mask", "Client 192.168.1.42 connected from 10.0.0.7", "Mask the last octet of IPv4 addresses."],
  ["luhn-number-validator", "Luhn number validator", "Luhn 校验器", "luhn-validate", "79927398713", "Validate card or identifier numbers with the Luhn algorithm."],
  ["luhn-check-digit-generator", "Luhn check digit generator", "Luhn 校验位生成器", "luhn-append", "7992739871", "Append the correct Luhn check digit."],
  ["url-risk-analyzer", "URL risk analyzer", "URL 风险分析器", "url-safety", "http://user:pass@192.168.1.1/%2f", "Analyze local URL structure signals without contacting the site."],
  ["hash-format-identifier", "Hash format identifier", "哈希格式识别器", "hash-identify", "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855", "Infer likely hash families from length and prefix."],
  ["xor-cipher", "XOR cipher", "XOR 加密解密", "xor-cipher", "OmniTools", "Encode or decode text with a repeating XOR key."],
  ["vigenere-cipher", "Vigenère cipher", "维吉尼亚密码", "vigenere", "ATTACK AT DAWN", "Encode or decode Latin text with a Vigenère key."],
  ["polybius-square-cipher", "Polybius square cipher", "波利比奥斯方阵密码", "polybius", "OMNITOOLS", "Encode or decode letters with a 5×5 Polybius square."],
  ["checksum-comparator", "Checksum comparator", "校验值比较器", "checksum-compare", "e3b0c44298fc1c149afbf4c8996fb924", "Compare two checksums without contacting a server."]
];
for (const [id, en, zh, operation, sample, desc] of securitySpecs) {
  const fields = [AF("input", "Input", "输入", sample)];
  if (operation === "xor-cipher") {
    fields.push(TF("key", "Key", "密钥", "local-secret"), SF("mode", "Mode", "模式", "encode", [["encode", "Encode", "编码"], ["decode", "Decode", "解码"]]));
  } else if (operation === "vigenere") {
    fields.push(TF("key", "Key", "密钥", "LOCAL"), SF("mode", "Mode", "模式", "encode", [["encode", "Encode", "编码"], ["decode", "Decode", "解码"]]));
  } else if (operation === "polybius") {
    fields.push(SF("mode", "Mode", "模式", "encode", [["encode", "Encode", "编码"], ["decode", "Decode", "解码"]]));
  } else if (operation === "checksum-compare") {
    fields.push(TF("second", "Second checksum", "第二个校验值", "e3b0c44298fc1c149afbf4c8996fb924"));
  }
  securityTool({
    category: "security",
    pluginId: id,
    en,
    zh,
    descEn: desc,
    descZh: `${zh}，所有计算均在浏览器本地完成。`,
    operation,
    fields
  });
}

// Network: local address, CIDR, port, and URL query calculations plus protocol references.
const networkTools = [
  ["cidr-information", "CIDR information calculator", "CIDR 信息计算器", "cidr-info", "10.0.0.0/24", [TF("cidr", "IPv4 CIDR", "IPv4 CIDR", "10.0.0.0/24")], "Show the network, broadcast, host range, and masks for an IPv4 CIDR."],
  ["cidr-subnet-splitter", "CIDR subnet splitter", "CIDR 子网拆分器", "cidr-split", "10.0.0.0/24", [TF("cidr", "IPv4 CIDR", "IPv4 CIDR", "10.0.0.0/24"), NF("prefix", "New prefix", "新前缀", 26, 1, 32)], "Split an IPv4 network into equally sized subnets."],
  ["cidr-containment-checker", "CIDR containment checker", "CIDR 包含关系检查器", "cidr-contains", "10.0.0.0/16", [TF("cidr1", "Container CIDR", "外层 CIDR", "10.0.0.0/16"), TF("cidr2", "Candidate CIDR", "候选 CIDR", "10.0.2.0/24")], "Check whether one IPv4 CIDR fully contains another."],
  ["cidr-overlap-checker", "CIDR overlap checker", "CIDR 重叠检查器", "cidr-overlap", "10.0.0.0/24", [TF("cidr1", "First CIDR", "第一个 CIDR", "10.0.0.0/24"), TF("cidr2", "Second CIDR", "第二个 CIDR", "10.0.0.128/25")], "Check whether two IPv4 networks overlap."],
  ["ipv4-address-sorter", "IPv4 address sorter", "IPv4 地址排序器", "ipv4-sort", "192.168.1.10", [AF("input", "IPv4 addresses", "IPv4 地址列表", "192.168.1.10\n10.0.0.2\n172.16.0.1\n192.168.1.2")], "Sort IPv4 addresses in numeric order."],
  ["ipv6-address-expander", "IPv6 address expander", "IPv6 地址展开器", "ipv6-expand", "2001:db8::1", [TF("input", "IPv6 address", "IPv6 地址", "2001:db8::1")], "Expand a compressed IPv6 address to eight full hextets."],
  ["ipv6-address-compressor", "IPv6 address compressor", "IPv6 地址压缩器", "ipv6-compress", "2001:0db8:0000:0000:0000:0000:0000:0001", [TF("input", "IPv6 address", "IPv6 地址", "2001:0db8:0000:0000:0000:0000:0000:0001")], "Compress an IPv6 address with the longest zero run."],
  ["ipv6-subnet-calculator", "IPv6 subnet calculator", "IPv6 子网计算器", "ipv6-subnet", "2001:db8::1/64", [TF("cidr", "IPv6 CIDR", "IPv6 CIDR", "2001:db8::1/64")], "Calculate IPv6 network boundaries and address count."],
  ["subnet-mask-converter", "Subnet mask converter", "子网掩码转换器", "subnet-mask", "24", [NF("prefix", "Prefix length", "前缀长度", 24, 0, 32)], "Convert an IPv4 prefix length into dotted mask, wildcard, and host counts."],
  ["port-range-expander", "Port range expander", "端口范围展开器", "port-range-expand", "8000-8010", [NF("start", "Start port", "起始端口", 8000, 1, 65535), NF("end", "End port", "结束端口", 8010, 1, 65535)], "List every port in a bounded TCP or UDP range."],
  ["port-list-normalizer", "Port list normalizer", "端口列表规范化器", "port-list-sort", "443, 80, 8000-8002, 80", [AF("input", "Ports and ranges", "端口和范围", "443, 80, 8000-8002, 80")], "Expand, deduplicate, and sort a local list of ports."],
  ["url-query-builder", "URL query builder", "URL 查询参数构建器", "url-query-builder", "https://example.com/search?old=1", [TF("base", "Base URL", "基础 URL", "https://example.com/search?old=1"), AF("params", "Parameters", "参数", "q=local tools\npage=2\ntag=private")], "Append and encode query parameters without making a request."]
];
for (const [id, en, zh, operation, , fields, desc] of networkTools) {
  add({
    category: "network",
    pluginId: id,
    en,
    zh,
    descEn: desc,
    descZh: `${zh}，全部计算均在浏览器本地完成，不发起网络请求。`,
    engine: "network",
    config: { operation },
    fields
  });
}

reference({
  category: "network",
  pluginId: "common-network-ports-reference",
  en: "Common network ports reference",
  zh: "常用网络端口速查",
  descEn: "Search common TCP and UDP service ports offline.",
  descZh: "离线查询常见 TCP 与 UDP 服务端口。",
  headers: [["Port", "端口"], ["Protocol", "协议"], ["Service", "服务"]],
  rows: [
    ["20/21", "TCP", "FTP data/control"], ["22", "TCP", "SSH"], ["25", "TCP", "SMTP"], ["53", "TCP/UDP", "DNS"], ["67/68", "UDP", "DHCP"],
    ["80", "TCP", "HTTP"], ["110", "TCP", "POP3"], ["123", "UDP", "NTP"], ["143", "TCP", "IMAP"], ["443", "TCP", "HTTPS"],
    ["445", "TCP", "SMB"], ["465", "TCP", "SMTPS"], ["587", "TCP", "SMTP submission"], ["993", "TCP", "IMAPS"], ["995", "TCP", "POP3S"],
    ["1433", "TCP", "Microsoft SQL Server"], ["3306", "TCP", "MySQL"], ["5432", "TCP", "PostgreSQL"], ["6379", "TCP", "Redis"], ["8080", "TCP", "HTTP alternate"]
  ]
});
reference({
  category: "network",
  pluginId: "dns-record-types-reference",
  en: "DNS record types reference",
  zh: "DNS 记录类型速查",
  descEn: "Search DNS record types and their local documentation summaries.",
  descZh: "离线搜索 DNS 记录类型及说明。",
  headers: [["Record", "记录"], ["Purpose", "用途"]],
  rows: [
    ["A", "IPv4 address"], ["AAAA", "IPv6 address"], ["CNAME", "Canonical name alias"], ["MX", "Mail exchange"],
    ["NS", "Authoritative name server"], ["TXT", "Arbitrary text metadata"], ["SRV", "Service location"], ["PTR", "Reverse DNS pointer"],
    ["SOA", "Zone authority record"], ["CAA", "Certificate authority authorization"], ["TLSA", "TLS association"], ["DS", "DNSSEC delegation signer"]
  ]
});
reference({
  category: "network",
  pluginId: "http-header-reference",
  en: "HTTP header reference",
  zh: "HTTP 请求头速查",
  descEn: "Search common request and response header names.",
  descZh: "离线搜索常见 HTTP 请求头与响应头。",
  headers: [["Header", "请求头"], ["Use", "用途"]],
  rows: [
    ["Accept", "Response media types accepted by the client"], ["Authorization", "Authentication credentials"], ["Cache-Control", "Caching directives"],
    ["Content-Type", "Representation media type"], ["ETag", "Representation version identifier"], ["If-None-Match", "Conditional cache validation"],
    ["Origin", "Request origin for CORS and CSRF checks"], ["Referer", "Previous document URL"], ["User-Agent", "Client identification"],
    ["Strict-Transport-Security", "Require HTTPS for future requests"], ["Content-Security-Policy", "Restrict resource loading"], ["Set-Cookie", "Set a cookie in a browser"]
  ]
});
reference({
  category: "network",
  pluginId: "tcp-flag-reference",
  en: "TCP flag reference",
  zh: "TCP 标志位速查",
  descEn: "Search TCP header flags and their meanings.",
  descZh: "离线查询 TCP 标志位及含义。",
  headers: [["Flag", "标志位"], ["Meaning", "含义"]],
  rows: [
    ["SYN", "Synchronize sequence numbers"], ["ACK", "Acknowledgment field is valid"], ["FIN", "Sender has finished sending"], ["RST", "Reset the connection"],
    ["PSH", "Push buffered data"], ["URG", "Urgent pointer is valid"], ["ECE", "ECN echo"], ["CWR", "Congestion window reduced"],
    ["NS", "ECN nonce sum"]
  ]
});

// Time: date arithmetic, timestamps, time zones, business days, and timers.
const timeTools = [
  ["unix-timestamp-converter", "Unix timestamp converter", "Unix 时间戳转换器", "timestamp", [TF("input", "Timestamp or date", "时间戳或日期", "2027-01-01T00:00:00Z"), SF("unit", "Numeric unit", "数字单位", "seconds", [["seconds", "Seconds", "秒"], ["milliseconds", "Milliseconds", "毫秒"]])]],
  ["date-difference-calculator", "Date difference calculator", "日期差计算器", "date-diff", [DF("start", "Start date", "开始日期", "2027-01-01"), DF("end", "End date", "结束日期", "2027-02-01")]],
  ["date-add-subtract", "Date add/subtract calculator", "日期加减计算器", "date-add", [DF("start", "Start date", "开始日期", "2027-01-01"), NF("amount", "Amount", "数量", 30, -100000, 100000), SF("unit", "Unit", "单位", "days", [["days", "Days", "天"], ["weeks", "Weeks", "周"], ["months", "Months", "月"], ["years", "Years", "年"]])]],
  ["exact-age-calculator", "Exact age calculator", "精确年龄计算器", "age", [DF("date", "Birth date", "出生日期", "1990-01-01"), DF("asOf", "As of date", "计算日期", "2027-01-01")]],
  ["business-day-counter", "Business day counter", "工作日计数器", "business-days", [DF("start", "Start date", "开始日期", "2027-01-01"), DF("end", "End date", "结束日期", "2027-01-31")]],
  ["time-zone-converter", "Time zone converter", "时区转换器", "timezone", [TF("datetime", "Local date and time", "本地日期和时间", "2027-01-01 09:00"), TF("fromZone", "From time zone", "源时区", "Asia/Shanghai"), TF("toZone", "To time zone", "目标时区", "America/Los_Angeles")]],
  ["iso-week-information", "ISO week information", "ISO 周信息", "week-info", [DF("date", "Date", "日期", "2027-01-01")]],
  ["day-of-year-calculator", "Day of year calculator", "一年中的第几天", "day-of-year", [DF("date", "Date", "日期", "2027-12-31")]],
  ["work-hours-calculator", "Work hours calculator", "工时计算器", "work-hours", [TF("start", "Start time", "开始时间", "09:00"), TF("end", "End time", "结束时间", "17:30"), NF("breakMinutes", "Unpaid break (minutes)", "无薪休息（分钟）", 30, 0, 720), NF("hourlyRate", "Hourly rate", "时薪", 30, 0, 1000000, 0.01)]],
  ["duration-formatter", "Duration formatter", "时长格式化器", "duration", [NF("seconds", "Seconds", "秒数", 3661, 0, 1000000000)]],
  ["countdown-calculator", "Countdown calculator", "倒计时计算器", "countdown", [TF("target", "Target date and time", "目标日期和时间", "2027-12-31T23:59:59Z")]],
  ["date-format-lab", "Date format inspector", "日期格式检查器", "date-formats", [DF("date", "Date", "日期", "2027-01-01")]],
  ["leap-year-checker", "Leap year checker", "闰年检查器", "leap-year", [DF("date", "Date in year", "年内日期", "2028-01-01")]]
];
for (const [id, en, zh, operation, fields] of timeTools) {
  add({
    category: "time",
    pluginId: id,
    en,
    zh,
    descEn: `Compute ${en.toLowerCase()} entirely in the browser.`,
    descZh: `在浏览器本地完成${zh}。`,
    engine: "date",
    config: { operation },
    fields
  });
}
reference({
  category: "time",
  pluginId: "iana-time-zone-reference",
  en: "IANA time zone reference",
  zh: "IANA 时区速查",
  descEn: "Search common IANA time zone identifiers.",
  descZh: "离线搜索常见 IANA 时区标识符。",
  headers: [["Time zone", "时区"], ["Typical offset", "常见偏移"], ["Region", "区域"]],
  rows: [
    ["UTC", "+00:00", "Coordinated Universal Time"], ["Asia/Shanghai", "+08:00", "China"], ["Asia/Tokyo", "+09:00", "Japan"], ["Asia/Singapore", "+08:00", "Singapore"],
    ["Asia/Kolkata", "+05:30", "India"], ["Europe/London", "+00:00 / +01:00", "United Kingdom"], ["Europe/Berlin", "+01:00 / +02:00", "Central Europe"],
    ["America/New_York", "-05:00 / -04:00", "US Eastern"], ["America/Chicago", "-06:00 / -05:00", "US Central"], ["America/Denver", "-07:00 / -06:00", "US Mountain"],
    ["America/Los_Angeles", "-08:00 / -07:00", "US Pacific"], ["Australia/Sydney", "+10:00 / +11:00", "Australia Eastern"]
  ]
});

// Math: algebra, statistics, geometry, and number theory.
formula({
  category: "math", pluginId: "quadratic-equation-solver", en: "Quadratic equation solver", zh: "一元二次方程求解器", descEn: "Solve real roots and show the discriminant of ax² + bx + c = 0.", descZh: "求解 ax² + bx + c = 0 的实数根并显示判别式。",
  fields: [NF("a", "a", "a", 1, -1e9, 1e9, "any"), NF("b", "b", "b", -3, -1e9, 1e9, "any"), NF("c", "c", "c", 2, -1e9, 1e9, "any")],
  outputs: [{ en: "Discriminant", zh: "判别式", expr: "b^2 - 4*a*c" }, { en: "First real root", zh: "第一个实根", expr: "(-b + sqrt(b^2 - 4*a*c)) / (2*a)" }, { en: "Second real root", zh: "第二个实根", expr: "(-b - sqrt(b^2 - 4*a*c)) / (2*a)" }],
  validations: [{ expr: "a != 0", en: "a must not be zero", zh: "a 不能为 0" }, { expr: "b^2 - 4*a*c >= 0", en: "This equation has no real roots", zh: "该方程没有实数根" }]
});
formula({
  category: "math", pluginId: "gcd-lcm-calculator", en: "GCD and LCM calculator", zh: "最大公约数与最小公倍数", descEn: "Calculate the greatest common divisor and least common multiple.", descZh: "计算两个整数的最大公约数和最小公倍数。",
  fields: [NF("a", "First integer", "第一个整数", 48, -1e9, 1e9), NF("b", "Second integer", "第二个整数", -18, -1e9, 1e9)],
  outputs: [{ en: "Greatest common divisor", zh: "最大公约数", expr: "gcd(a,b)" }, { en: "Least common multiple", zh: "最小公倍数", expr: "lcm(a,b)" }],
  validations: [{ expr: "a != 0 || b != 0", en: "At least one integer must be nonzero", zh: "至少一个整数不能为 0" }]
});
formula({
  category: "math", pluginId: "prime-number-checker", en: "Prime number checker", zh: "质数检查器", descEn: "Check whether an integer is prime.", descZh: "检查整数是否为质数。",
  fields: [NF("n", "Integer", "整数", 97, -1e9, 1e9)],
  outputs: [{ en: "Prime result", zh: "质数结果", expr: "isprime(n)" }, { en: "Next prime offset", zh: "质数标记", expr: "isprime(n) == 1 ? 1 : 0" }]
});
formula({
  category: "math", pluginId: "factorial-calculator", en: "Factorial calculator", zh: "阶乘计算器", descEn: "Calculate n! for non-negative integers up to 170.", descZh: "计算 0 至 170 之间整数的阶乘。",
  fields: [NF("n", "n", "n", 10, 0, 170)],
  outputs: [{ en: "n factorial", zh: "n 的阶乘", expr: "factorial(n)" }],
  validations: [{ expr: "n >= 0 && n <= 170 && n == floor(n)", en: "n must be an integer from 0 to 170", zh: "n 必须是 0 到 170 的整数" }]
});
formula({
  category: "math", pluginId: "fibonacci-number-calculator", en: "Fibonacci number calculator", zh: "斐波那契数计算器", descEn: "Calculate the nth Fibonacci number with F(0)=0 and F(1)=1.", descZh: "计算第 n 个斐波那契数。",
  fields: [NF("n", "n", "n", 20, 0, 1475)],
  outputs: [{ en: "Fibonacci number", zh: "斐波那契数", expr: "fib(n)" }]
});
formula({
  category: "math", pluginId: "combination-calculator", en: "Combination calculator", zh: "组合数计算器", descEn: "Calculate C(n,r) for choosing r items from n.", descZh: "计算从 n 个项目中选取 r 个的组合数。",
  fields: [NF("n", "n", "n", 10, 0, 170), NF("r", "r", "r", 3, 0, 170)],
  outputs: [{ en: "Combinations", zh: "组合数", expr: "factorial(n)/(factorial(r)*factorial(n-r))" }],
  validations: [{ expr: "r >= 0 && r <= n", en: "r must be between 0 and n", zh: "r 必须在 0 到 n 之间" }]
});
formula({
  category: "math", pluginId: "permutation-calculator", en: "Permutation calculator", zh: "排列数计算器", descEn: "Calculate P(n,r) for ordered arrangements.", descZh: "计算从 n 个项目中选取 r 个的排列数。",
  fields: [NF("n", "n", "n", 10, 0, 170), NF("r", "r", "r", 3, 0, 170)],
  outputs: [{ en: "Permutations", zh: "排列数", expr: "factorial(n)/factorial(n-r)" }],
  validations: [{ expr: "r >= 0 && r <= n", en: "r must be between 0 and n", zh: "r 必须在 0 到 n 之间" }]
});
formula({
  category: "math", pluginId: "logarithm-calculator", en: "Logarithm calculator", zh: "对数计算器", descEn: "Calculate logarithms in arbitrary bases.", descZh: "计算任意底数的对数。",
  fields: [NF("x", "Value", "数值", 1000, 1e-9, 1e15, 0.0001), NF("base", "Base", "底数", 10, 0.0001, 10000, 0.0001)],
  outputs: [{ en: "Logarithm", zh: "对数", expr: "ln(x)/ln(base)" }],
  validations: [{ expr: "x > 0 && base > 0 && base != 1", en: "x and base must be positive and base cannot be 1", zh: "x 和底数必须为正数且底数不能为 1" }]
});
formula({
  category: "math", pluginId: "four-number-mean", en: "Average of four numbers", zh: "四数平均值", descEn: "Calculate the arithmetic mean of four values.", descZh: "计算四个数值的算术平均数。",
  fields: [NF("a", "Value 1", "数值 1", 10, -1e12, 1e12, "any"), NF("b", "Value 2", "数值 2", 20, -1e12, 1e12, "any"), NF("c", "Value 3", "数值 3", 30, -1e12, 1e12, "any"), NF("d", "Value 4", "数值 4", 40, -1e12, 1e12, "any")],
  outputs: [{ en: "Mean", zh: "平均值", expr: "mean(a,b,c,d)" }, { en: "Sum", zh: "总和", expr: "a+b+c+d" }]
});
formula({
  category: "math", pluginId: "four-number-median", en: "Median of four numbers", zh: "四数中位数", descEn: "Calculate the median of four values.", descZh: "计算四个数值的中位数。",
  fields: [NF("a", "Value 1", "数值 1", 10, -1e12, 1e12, "any"), NF("b", "Value 2", "数值 2", 40, -1e12, 1e12, "any"), NF("c", "Value 3", "数值 3", 20, -1e12, 1e12, "any"), NF("d", "Value 4", "数值 4", 30, -1e12, 1e12, "any")],
  outputs: [{ en: "Median", zh: "中位数", expr: "median(a,b,c,d)" }]
});
formula({
  category: "math", pluginId: "four-number-standard-deviation", en: "Standard deviation of four numbers", zh: "四数标准差", descEn: "Calculate population standard deviation for four values.", descZh: "计算四个数值的总体标准差。",
  fields: [NF("a", "Value 1", "数值 1", 2, -1e12, 1e12, "any"), NF("b", "Value 2", "数值 2", 4, -1e12, 1e12, "any"), NF("c", "Value 3", "数值 3", 4, -1e12, 1e12, "any"), NF("d", "Value 4", "数值 4", 6, -1e12, 1e12, "any")],
  outputs: [{ en: "Population standard deviation", zh: "总体标准差", expr: "stdev(a,b,c,d)" }, { en: "Mean", zh: "平均值", expr: "mean(a,b,c,d)" }]
});
formula({
  category: "math", pluginId: "z-score-calculator", en: "Z-score calculator", zh: "Z 分数计算器", descEn: "Calculate how many standard deviations a value lies from the mean.", descZh: "计算数值距离平均值有多少个标准差。",
  fields: [NF("value", "Observed value", "观测值", 82, -1e12, 1e12, "any"), NF("mean", "Mean", "平均值", 70, -1e12, 1e12, "any"), NF("sd", "Standard deviation", "标准差", 8, 1e-9, 1e12, 0.001)],
  outputs: [{ en: "Z-score", zh: "Z 分数", expr: "(value-mean)/sd" }],
  validations: [{ expr: "sd > 0", en: "Standard deviation must be positive", zh: "标准差必须大于 0" }]
});
formula({
  category: "math", pluginId: "line-slope-calculator", en: "Line slope calculator", zh: "直线斜率计算器", descEn: "Calculate slope, angle, and intercept from two points.", descZh: "根据两点计算斜率、角度和截距。",
  fields: [NF("x1", "x₁", "x₁", 1, -1e9, 1e9, "any"), NF("y1", "y₁", "y₁", 2, -1e9, 1e9, "any"), NF("x2", "x₂", "x₂", 5, -1e9, 1e9, "any"), NF("y2", "y₂", "y₂", 11, -1e9, 1e9, "any")],
  outputs: [{ en: "Slope", zh: "斜率", expr: "(y2-y1)/(x2-x1)" }, { en: "Angle", zh: "角度", expr: "atan((y2-y1)/(x2-x1))*180/3.141592653589793", suffix: "°" }, { en: "Y-intercept", zh: "纵截距", expr: "y1 - (y2-y1)/(x2-x1)*x1" }],
  validations: [{ expr: "x1 != x2", en: "x coordinates must differ", zh: "两个 x 坐标不能相同" }]
});
formula({
  category: "math", pluginId: "two-point-distance", en: "2D distance calculator", zh: "二维距离计算器", descEn: "Calculate Euclidean distance and midpoint between two points.", descZh: "计算两点间的欧氏距离和中点。",
  fields: [NF("x1", "x₁", "x₁", 0, -1e9, 1e9, "any"), NF("y1", "y₁", "y₁", 0, -1e9, 1e9, "any"), NF("x2", "x₂", "x₂", 3, -1e9, 1e9, "any"), NF("y2", "y₂", "y₂", 4, -1e9, 1e9, "any")],
  outputs: [{ en: "Distance", zh: "距离", expr: "sqrt((x2-x1)^2+(y2-y1)^2)" }, { en: "Midpoint x", zh: "中点 x", expr: "(x1+x2)/2" }, { en: "Midpoint y", zh: "中点 y", expr: "(y1+y2)/2" }]
});
formula({
  category: "math", pluginId: "circle-measurements", en: "Circle measurements", zh: "圆测量计算器", descEn: "Calculate circumference and area from radius.", descZh: "根据半径计算圆周长和面积。",
  fields: [NF("r", "Radius", "半径", 5, 0, 1e12, "any")],
  outputs: [{ en: "Diameter", zh: "直径", expr: "2*r" }, { en: "Circumference", zh: "周长", expr: "2*3.141592653589793*r" }, { en: "Area", zh: "面积", expr: "3.141592653589793*r^2" }],
  validations: [{ expr: "r >= 0", en: "Radius cannot be negative", zh: "半径不能为负数" }]
});
formula({
  category: "math", pluginId: "rectangle-measurements", en: "Rectangle measurements", zh: "矩形测量计算器", descEn: "Calculate perimeter, area, and diagonal from width and height.", descZh: "根据宽和高计算周长、面积和对角线。",
  fields: [NF("w", "Width", "宽", 8, 0, 1e12, "any"), NF("h", "Height", "高", 6, 0, 1e12, "any")],
  outputs: [{ en: "Area", zh: "面积", expr: "w*h" }, { en: "Perimeter", zh: "周长", expr: "2*(w+h)" }, { en: "Diagonal", zh: "对角线", expr: "sqrt(w^2+h^2)" }],
  validations: [{ expr: "w >= 0 && h >= 0", en: "Dimensions cannot be negative", zh: "尺寸不能为负数" }]
});
formula({
  category: "math", pluginId: "triangle-area-heron", en: "Triangle area calculator", zh: "三角形面积计算器", descEn: "Calculate area and perimeter from three side lengths.", descZh: "根据三条边长计算面积和周长。",
  fields: [NF("a", "Side a", "边 a", 3, 0, 1e9, "any"), NF("b", "Side b", "边 b", 4, 0, 1e9, "any"), NF("c", "Side c", "边 c", 5, 0, 1e9, "any")],
  outputs: [{ en: "Area", zh: "面积", expr: "sqrt(((a+b+c)/2)*(((a+b+c)/2)-a)*(((a+b+c)/2)-b)*(((a+b+c)/2)-c))" }, { en: "Perimeter", zh: "周长", expr: "a+b+c" }],
  validations: [{ expr: "a+b>c && a+c>b && b+c>a", en: "These side lengths cannot form a triangle", zh: "这些边长无法构成三角形" }]
});
formula({
  category: "math", pluginId: "cylinder-measurements", en: "Cylinder measurements", zh: "圆柱测量计算器", descEn: "Calculate cylinder volume and surface area.", descZh: "计算圆柱体积和表面积。",
  fields: [NF("r", "Radius", "半径", 3, 0, 1e9, "any"), NF("h", "Height", "高", 8, 0, 1e9, "any")],
  outputs: [{ en: "Volume", zh: "体积", expr: "3.141592653589793*r^2*h" }, { en: "Total surface area", zh: "总表面积", expr: "2*3.141592653589793*r*(r+h)" }],
  validations: [{ expr: "r >= 0 && h >= 0", en: "Dimensions cannot be negative", zh: "尺寸不能为负数" }]
});
formula({
  category: "math", pluginId: "sphere-measurements", en: "Sphere measurements", zh: "球体测量计算器", descEn: "Calculate sphere volume and surface area.", descZh: "计算球体体积和表面积。",
  fields: [NF("r", "Radius", "半径", 3, 0, 1e9, "any")],
  outputs: [{ en: "Volume", zh: "体积", expr: "(4/3)*3.141592653589793*r^3" }, { en: "Surface area", zh: "表面积", expr: "4*3.141592653589793*r^2" }],
  validations: [{ expr: "r >= 0", en: "Radius cannot be negative", zh: "半径不能为负数" }]
});
formula({
  category: "math", pluginId: "trapezoid-measurements", en: "Trapezoid measurements", zh: "梯形测量计算器", descEn: "Calculate trapezoid area and midline.", descZh: "计算梯形面积和中位线。",
  fields: [NF("a", "Base a", "上底", 6, 0, 1e9, "any"), NF("b", "Base b", "下底", 10, 0, 1e9, "any"), NF("h", "Height", "高", 4, 0, 1e9, "any")],
  outputs: [{ en: "Area", zh: "面积", expr: "(a+b)*h/2" }, { en: "Midline", zh: "中位线", expr: "(a+b)/2" }],
  validations: [{ expr: "a >= 0 && b >= 0 && h >= 0", en: "Dimensions cannot be negative", zh: "尺寸不能为负数" }]
});

// Finance: loan, savings, tax, yield, and personal-finance calculators.
const financeFormulas = [
  ["loan-monthly-payment", "Loan payment calculator", "贷款月供计算器", "Calculate monthly payment, total paid, and total interest.", [NF("principal", "Loan principal", "贷款本金", 20000, 0, 1e12, 0.01), NF("rate", "Annual interest rate (%)", "年利率（%）", 6, 0, 1000, 0.01), NF("months", "Term (months)", "期限（月）", 48, 1, 1200)], [
    ["Monthly payment", "月供", "if(rate==0,principal/months,principal*(rate/1200)/(1-(1+rate/1200)^(-months)))"],
    ["Total paid", "总还款", "if(rate==0,principal,principal*(rate/1200)/(1-(1+rate/1200)^(-months))*months)"],
    ["Total interest", "总利息", "if(rate==0,0,principal*(rate/1200)/(1-(1+rate/1200)^(-months))*months-principal)"]
  ]],
  ["mortgage-payment-calculator", "Mortgage payment calculator", "房贷月供计算器", "Estimate mortgage principal and payment after a down payment.", [NF("price", "Home price", "房屋价格", 350000, 0, 1e12, 1), NF("downPct", "Down payment (%)", "首付比例（%）", 20, 0, 100, 0.1), NF("rate", "Annual interest rate (%)", "年利率（%）", 5.5, 0, 100, 0.01), NF("years", "Term (years)", "期限（年）", 30, 1, 50)], [
    ["Loan principal", "贷款本金", "price*(1-downPct/100)"],
    ["Monthly payment", "月供", "price*(1-downPct/100)*if(rate==0,1/(years*12),(rate/1200)/(1-(1+rate/1200)^(-years*12)))"],
    ["Total interest", "总利息", "price*(1-downPct/100)*if(rate==0,1/(years*12),(rate/1200)/(1-(1+rate/1200)^(-years*12)))*years*12-price*(1-downPct/100)"]
  ]],
  ["auto-loan-payment-calculator", "Auto loan payment calculator", "汽车贷款月供计算器", "Estimate an auto loan payment after a trade-in.", [NF("price", "Vehicle price", "车辆价格", 30000, 0, 1e12, 1), NF("tradeIn", "Trade-in or down payment", "置换或首付", 5000, 0, 1e12, 1), NF("rate", "Annual interest rate (%)", "年利率（%）", 6.5, 0, 100, 0.01), NF("months", "Term (months)", "期限（月）", 60, 1, 240)], [
    ["Amount financed", "融资金额", "max(0,price-tradeIn)"],
    ["Monthly payment", "月供", "max(0,price-tradeIn)*if(rate==0,1/months,(rate/1200)/(1-(1+rate/1200)^(-months)))"],
    ["Total interest", "总利息", "max(0,price-tradeIn)*if(rate==0,1/months,(rate/1200)/(1-(1+rate/1200)^(-months)))*months-max(0,price-tradeIn)"]
  ]],
  ["credit-card-minimum-payment", "Credit card minimum payment", "信用卡最低还款额", "Estimate a percentage-based minimum payment with a floor.", [NF("balance", "Balance", "账单余额", 2500, 0, 1e12, 0.01), NF("percent", "Minimum percent (%)", "最低还款比例（%）", 2, 0, 100, 0.1), NF("floor", "Minimum floor", "最低金额", 25, 0, 100000, 0.01)], [
    ["Minimum payment", "最低还款额", "min(balance,max(floor,balance*percent/100))"],
    ["Remaining balance", "剩余余额", "max(0,balance-min(balance,max(floor,balance*percent/100)))"]
  ]],
  ["credit-card-payoff-calculator", "Credit card payoff calculator", "信用卡还清计算器", "Estimate months and interest needed to pay off a balance.", [NF("balance", "Balance", "账单余额", 5000, 0, 1e12, 0.01), NF("rate", "Annual interest rate (%)", "年利率（%）", 22, 0, 1000, 0.01), NF("payment", "Monthly payment", "每月还款", 150, 0.01, 1e12, 0.01)], [
    ["Payoff months", "还清月数", "if(rate==0,balance/payment,if(payment<=balance*rate/1200,999999,ln(payment/(payment-balance*rate/1200))/ln(1+rate/1200)))"],
    ["Payoff years", "还清年数", "if(rate==0,balance/payment/12,if(payment<=balance*rate/1200,999999,ln(payment/(payment-balance*rate/1200))/ln(1+rate/1200)/12))"]
  ], [{ expr: "payment > balance*rate/1200 || rate == 0", en: "Payment is too low to reduce this balance", zh: "还款额过低，无法减少该余额" }]],
  ["compound-interest-calculator", "Compound interest calculator", "复利计算器", "Calculate future value with periodic compounding.", [NF("principal", "Principal", "本金", 10000, 0, 1e12, 0.01), NF("rate", "Annual rate (%)", "年利率（%）", 7, -100, 1000, 0.01), NF("years", "Years", "年数", 10, 0, 200, 0.1), NF("compounds", "Compounds per year", "每年复利次数", 12, 1, 365)], [
    ["Future value", "未来价值", "principal*(1+rate/100/compounds)^(compounds*years)"],
    ["Interest earned", "利息收益", "principal*(1+rate/100/compounds)^(compounds*years)-principal"]
  ]],
  ["simple-interest-calculator", "Simple interest calculator", "单利计算器", "Calculate simple interest and total principal.", [NF("principal", "Principal", "本金", 10000, 0, 1e12, 0.01), NF("rate", "Annual rate (%)", "年利率（%）", 5, 0, 1000, 0.01), NF("years", "Years", "年数", 3, 0, 200, 0.1)], [
    ["Interest", "利息", "principal*rate/100*years"],
    ["Total", "本息合计", "principal*(1+rate/100*years)"]
  ]],
  ["future-value-calculator", "Future value calculator", "终值计算器", "Calculate the future value of a present amount.", [NF("present", "Present value", "现值", 10000, 0, 1e12, 0.01), NF("rate", "Annual rate (%)", "年利率（%）", 6, -100, 1000, 0.01), NF("years", "Years", "年数", 10, 0, 200, 0.1)], [["Future value", "终值", "present*(1+rate/100)^years"]]],
  ["present-value-calculator", "Present value calculator", "现值计算器", "Discount a future amount back to today.", [NF("future", "Future value", "未来金额", 20000, 0, 1e12, 0.01), NF("rate", "Discount rate (%)", "折现率（%）", 6, 0, 1000, 0.01), NF("years", "Years", "年数", 10, 0, 200, 0.1)], [["Present value", "现值", "future/(1+rate/100)^years"]]],
  ["annuity-payment-calculator", "Annuity payment calculator", "年金支付计算器", "Calculate a level payment for a present value.", [NF("principal", "Present value", "现值", 100000, 0, 1e12, 0.01), NF("rate", "Annual rate (%)", "年利率（%）", 5, 0, 1000, 0.01), NF("years", "Years", "年数", 20, 0.1, 100)], [["Monthly payment", "月供", "principal*if(rate==0,1/(years*12),(rate/1200)/(1-(1+rate/1200)^(-years*12)))"]]],
  ["savings-goal-calculator", "Savings goal calculator", "储蓄目标计算器", "Estimate monthly savings needed to reach a goal.", [NF("target", "Target amount", "目标金额", 50000, 0, 1e12, 0.01), NF("current", "Current savings", "当前储蓄", 5000, 0, 1e12, 0.01), NF("rate", "Annual return (%)", "年化收益率（%）", 4, -100, 1000, 0.01), NF("months", "Months", "月数", 60, 1, 1200)], [["Monthly contribution", "每月储蓄", "if(rate==0,max(0,target-current)/months,max(0,target-current)*(rate/1200)/((1+rate/1200)^months-1))"]]],
  ["retirement-corpus-calculator", "Retirement corpus calculator", "退休资金需求计算器", "Estimate the corpus needed at a chosen safe withdrawal rate.", [NF("annualExpense", "Annual retirement expense", "退休年支出", 48000, 0, 1e12, 1), NF("withdrawalRate", "Safe withdrawal rate (%)", "安全提取率（%）", 4, 0.1, 100, 0.1), NF("inflation", "Inflation (%)", "通胀率（%）", 3, 0, 100, 0.1), NF("years", "Years until retirement", "距离退休年数", 20, 0, 100, 0.1)], [
    ["Inflated annual expense", "通胀后年支出", "annualExpense*(1+inflation/100)^years"],
    ["Required corpus", "所需资金", "annualExpense*(1+inflation/100)^years/(withdrawalRate/100)"]
  ]],
  ["inflation-calculator", "Inflation adjusted value", "通货膨胀计算器", "Estimate the future nominal cost or past purchasing power.", [NF("amount", "Amount", "金额", 1000, 0, 1e12, 0.01), NF("inflation", "Annual inflation (%)", "年通胀率（%）", 3, -100, 1000, 0.01), NF("years", "Years", "年数", 10, 0, 200, 0.1)], [["Future nominal cost", "未来名义成本", "amount*(1+inflation/100)^years"], ["Purchasing power", "实际购买力", "amount/(1+inflation/100)^years"]]],
  ["vat-calculator", "VAT calculator", "增值税计算器", "Calculate net, VAT, and gross values.", [NF("gross", "Gross amount", "含税金额", 120, 0, 1e12, 0.01), NF("rate", "VAT rate (%)", "增值税率（%）", 20, 0, 100, 0.01)], [["Net amount", "不含税金额", "gross/(1+rate/100)"], ["VAT amount", "税额", "gross-gross/(1+rate/100)"]]],
  ["sales-tax-calculator", "Sales tax calculator", "销售税计算器", "Add sales tax to a pre-tax price.", [NF("price", "Price before tax", "税前价格", 100, 0, 1e12, 0.01), NF("rate", "Tax rate (%)", "税率（%）", 8.25, 0, 100, 0.01)], [["Tax", "税额", "price*rate/100"], ["Total", "含税总价", "price*(1+rate/100)"]]],
  ["discount-calculator", "Discount calculator", "折扣计算器", "Calculate savings and final price after a discount.", [NF("price", "Original price", "原价", 120, 0, 1e12, 0.01), NF("discount", "Discount (%)", "折扣（%）", 25, 0, 100, 0.01)], [["Savings", "节省金额", "price*discount/100"], ["Final price", "折后价", "price*(1-discount/100)"]]],
  ["tip-calculator", "Tip and split calculator", "小费与分账计算器", "Calculate tip, total, and per-person amount.", [NF("bill", "Bill", "账单金额", 86, 0, 1e12, 0.01), NF("tip", "Tip (%)", "小费（%）", 15, 0, 100, 0.1), NF("people", "People", "人数", 2, 1, 1000)], [["Tip", "小费", "bill*tip/100"], ["Total", "合计", "bill*(1+tip/100)"], ["Per person", "人均", "bill*(1+tip/100)/people"]]],
  ["apr-to-monthly-rate", "APR to monthly rate", "APR 转月利率", "Convert nominal APR into a periodic monthly rate.", [NF("apr", "APR (%)", "年化利率（%）", 18, 0, 1000, 0.01)], [["Monthly rate", "月利率", "apr/12", "%"], ["Monthly decimal", "月利率小数", "apr/1200"]]],
  ["effective-annual-rate", "Effective annual rate", "实际年利率", "Calculate effective annual rate from a nominal rate and compounding frequency.", [NF("nominal", "Nominal annual rate (%)", "名义年利率（%）", 12, -100, 1000, 0.01), NF("compounds", "Compounds per year", "每年复利次数", 12, 1, 365)], [["Effective annual rate", "实际年利率", "((1+nominal/100/compounds)^compounds-1)*100", "%"], ["Effective decimal", "实际年利率小数", "(1+nominal/100/compounds)^compounds-1"]]],
  ["cd-maturity-calculator", "CD maturity calculator", "定期存单到期计算器", "Estimate certificate-of-deposit interest and maturity value.", [NF("principal", "Principal", "本金", 10000, 0, 1e12, 0.01), NF("rate", "Annual rate (%)", "年利率（%）", 4.5, 0, 1000, 0.01), NF("months", "Term (months)", "期限（月）", 12, 1, 1200)], [["Interest", "利息", "principal*(1+rate/100/12)^months-principal"], ["Maturity value", "到期金额", "principal*(1+rate/100/12)^months"]]],
  ["bond-current-yield", "Bond current yield", "债券当前收益率", "Calculate current yield from annual coupon and price.", [NF("coupon", "Annual coupon payment", "年票息", 50, 0, 1e12, 0.01), NF("price", "Bond price", "债券价格", 950, 0.01, 1e12, 0.01)], [["Current yield", "当前收益率", "coupon/price*100", "%"], ["Current yield decimal", "当前收益率小数", "coupon/price"]]],
  ["dividend-yield-calculator", "Dividend yield calculator", "股息率计算器", "Calculate dividend yield from annual dividend and share price.", [NF("dividend", "Annual dividend per share", "每股年股息", 2.4, 0, 1e9, 0.001), NF("price", "Share price", "股价", 60, 0.01, 1e12, 0.01)], [["Dividend yield", "股息率", "dividend/price*100", "%"], ["Dividend yield decimal", "股息率小数", "dividend/price"]]],
  ["stock-profit-calculator", "Stock profit calculator", "股票收益计算器", "Calculate profit and return after fees.", [NF("buy", "Buy price", "买入价", 100, 0, 1e9, 0.01), NF("sell", "Sell price", "卖出价", 125, 0, 1e9, 0.01), NF("shares", "Shares", "股数", 10, 0, 1e9), NF("fees", "Total fees", "总费用", 5, 0, 1e9, 0.01)], [["Profit", "收益", "(sell-buy)*shares-fees"], ["Return", "收益率", "((sell-buy)*shares-fees)/(buy*shares)*100", "%"]]],
  ["emergency-fund-calculator", "Emergency fund calculator", "应急基金计算器", "Estimate an emergency fund target and current gap.", [NF("expenses", "Monthly essential expenses", "每月必要支出", 3500, 0, 1e12, 0.01), NF("months", "Months of coverage", "覆盖月数", 6, 1, 60), NF("current", "Current savings", "当前储蓄", 5000, 0, 1e12, 0.01)], [["Target fund", "目标基金", "expenses*months"], ["Gap", "资金缺口", "max(0,expenses*months-current)"]]],
  ["rent-vs-buy-calculator", "Rent versus buy calculator", "租房与买房对比计算器", "Compare simplified cumulative rent and ownership costs.", [NF("rent", "Monthly rent", "月租", 2200, 0, 1e9, 0.01), NF("price", "Home price", "房屋价格", 350000, 0, 1e12, 1), NF("downPct", "Down payment (%)", "首付比例（%）", 20, 0, 100, 0.1), NF("rate", "Mortgage rate (%)", "房贷利率（%）", 5.5, 0, 100, 0.01), NF("years", "Comparison years", "对比年数", 10, 1, 50)], [["Rent paid", "累计租金", "rent*12*years"], ["Ownership outlay", "购房累计支出", "price*downPct/100 + price*(1-downPct/100)*if(rate==0,1/(30*12),(rate/1200)/(1-(1+rate/1200)^(-360)))*years*12"], ["Difference (buy minus rent)", "差额（买房减租房）", "price*downPct/100 + price*(1-downPct/100)*if(rate==0,1/(30*12),(rate/1200)/(1-(1+rate/1200)^(-360)))*years*12 - rent*12*years"]]],
  ["debt-to-income-ratio", "Debt-to-income ratio", "债务收入比", "Calculate monthly debt-to-income ratio.", [NF("debt", "Monthly debt payment", "每月债务支出", 1800, 0, 1e12, 0.01), NF("income", "Gross monthly income", "月税前收入", 6500, 0.01, 1e12, 0.01)], [["Debt-to-income ratio", "债务收入比", "debt/income*100", "%"], ["Ratio decimal", "比率小数", "debt/income"]]],
  ["rule-of-72-calculator", "Rule of 72 calculator", "72 法则计算器", "Estimate doubling time from a fixed annual return.", [NF("rate", "Annual return (%)", "年化收益率（%）", 8, 0.01, 1000, 0.01)], [["Approximate doubling years", "预计翻倍年数", "72/rate"], ["Exact doubling years", "精确翻倍年数", "ln(2)/ln(1+rate/100)"]]],
  ["margin-liquidation-calculator", "Margin liquidation price", "杠杆强平价格计算器", "Estimate a simplified long-position liquidation price.", [NF("entry", "Entry price", "开仓价格", 100, 0, 1e12, 0.01), NF("leverage", "Leverage", "杠杆倍数", 5, 1, 1000, 1), NF("maintenance", "Maintenance margin (%)", "维持保证金率（%）", 0.5, 0, 100, 0.01)], [["Liquidation price", "预计强平价格", "entry*(1-1/leverage+maintenance/100)"], ["Distance to liquidation", "距离强平比例", "1/leverage*100-maintenance", "%"]], [{ expr: "maintenance/100 < 1/leverage", en: "Maintenance margin must be below the initial margin requirement", zh: "维持保证金率必须低于初始保证金要求" }]]
];
for (const [id, en, zh, descEn, fields, outputs, validations = []] of financeFormulas) {
  formula({
    category: "finance", pluginId: id, en, zh,
    descEn, descZh: `${zh}，全部计算在浏览器本地完成。`,
    fields, outputs: outputs.map(([oEn, oZh, expr, suffix]) => ({ en: oEn, zh: oZh, expr, suffix })), validations
  });
}

// Business: pricing, unit economics, runway, and inventory calculators.
const businessFormulas = [
  ["profit-margin-calculator", "Profit margin calculator", "利润率计算器", [NF("revenue", "Revenue", "收入", 100000, 0, 1e12, 0.01), NF("cost", "Cost", "成本", 62000, 0, 1e12, 0.01)], [["Profit", "利润", "revenue-cost"], ["Profit margin", "利润率", "(revenue-cost)/revenue*100", "%"]]],
  ["markup-calculator", "Markup calculator", "加价率计算器", [NF("cost", "Cost", "成本", 60, 0, 1e12, 0.01), NF("markup", "Markup (%)", "加价率（%）", 40, 0, 10000, 0.01)], [["Selling price", "售价", "cost*(1+markup/100)"], ["Profit", "利润", "cost*markup/100"]]],
  ["break-even-units", "Break-even units calculator", "盈亏平衡销量计算器", [NF("fixedCost", "Fixed cost", "固定成本", 20000, 0, 1e12, 0.01), NF("price", "Price per unit", "单价", 25, 0.01, 1e12, 0.01), NF("variableCost", "Variable cost per unit", "单位变动成本", 10, 0, 1e12, 0.01)], [["Break-even units", "盈亏平衡销量", "fixedCost/(price-variableCost)"], ["Contribution margin", "单位贡献毛益", "price-variableCost"]], [{ expr: "price > variableCost", en: "Price must exceed variable cost", zh: "单价必须高于单位变动成本" }]],
  ["break-even-revenue", "Break-even revenue calculator", "盈亏平衡收入计算器", [NF("fixedCost", "Fixed cost", "固定成本", 20000, 0, 1e12, 0.01), NF("contributionRatio", "Contribution margin (%)", "贡献毛益率（%）", 40, 0.01, 100, 0.01)], [["Break-even revenue", "盈亏平衡收入", "fixedCost/(contributionRatio/100)"]]],
  ["roi-calculator", "Return on investment calculator", "投资回报率计算器", [NF("gain", "Net gain", "净收益", 15000, -1e12, 1e12, 0.01), NF("investment", "Investment", "投资额", 50000, 0.01, 1e12, 0.01)], [["ROI", "投资回报率", "gain/investment*100", "%"], ["Return multiplier", "回报倍数", "1+gain/investment"]]],
  ["cac-calculator", "Customer acquisition cost", "客户获取成本", [NF("spend", "Sales and marketing spend", "销售与营销支出", 12000, 0, 1e12, 0.01), NF("customers", "New customers", "新客户数", 40, 0.01, 1e9, 1)], [["CAC", "获客成本", "spend/customers"]]],
  ["ltv-calculator", "Customer lifetime value", "客户生命周期价值", [NF("arpu", "Monthly revenue per customer", "每客户月收入", 80, 0, 1e9, 0.01), NF("grossMargin", "Gross margin (%)", "毛利率（%）", 75, 0, 100, 0.01), NF("churn", "Monthly churn (%)", "月流失率（%）", 3, 0.01, 100, 0.01)], [["Customer lifetime value", "客户生命周期价值", "arpu*grossMargin/100/(churn/100)"], ["Average lifetime months", "平均生命周期月数", "1/(churn/100)"]]],
  ["churn-rate-calculator", "Churn rate calculator", "客户流失率计算器", [NF("start", "Customers at start", "期初客户数", 500, 0, 1e9), NF("lost", "Customers lost", "流失客户数", 15, 0, 1e9)], [["Churn rate", "流失率", "lost/start*100", "%"], ["Retention rate", "留存率", "(1-lost/start)*100", "%"]], [{ expr: "start > 0 && lost <= start", en: "Start customers must be positive and lost cannot exceed start", zh: "期初客户数必须大于 0，且流失数不能超过期初数" }]],
  ["mrr-calculator", "Monthly recurring revenue", "月度经常性收入", [NF("customers", "Active customers", "活跃客户数", 250, 0, 1e9), NF("arpu", "Average monthly revenue", "平均月收入", 99, 0, 1e9, 0.01)], [["MRR", "月度经常性收入", "customers*arpu"]]],
  ["arr-calculator", "Annual recurring revenue", "年度经常性收入", [NF("customers", "Active customers", "活跃客户数", 250, 0, 1e9), NF("arpu", "Average monthly revenue", "平均月收入", 99, 0, 1e9, 0.01)], [["MRR", "月度经常性收入", "customers*arpu"], ["ARR", "年度经常性收入", "customers*arpu*12"]]],
  ["burn-rate-calculator", "Net burn rate calculator", "净现金消耗率计算器", [NF("startingCash", "Starting cash", "期初现金", 500000, 0, 1e12, 0.01), NF("endingCash", "Ending cash", "期末现金", 380000, 0, 1e12, 0.01), NF("months", "Months", "月数", 1, 1, 1200)], [["Monthly burn", "月现金消耗", "(startingCash-endingCash)/months"]]],
  ["cash-runway-calculator", "Cash runway calculator", "现金跑道计算器", [NF("cash", "Current cash", "当前现金", 380000, 0, 1e12, 0.01), NF("monthlyBurn", "Monthly net burn", "月净消耗", 45000, 0.01, 1e12, 0.01)], [["Runway months", "现金可支撑月数", "cash/monthlyBurn"], ["Runway years", "现金可支撑年数", "cash/monthlyBurn/12"]]],
  ["gross-margin-calculator", "Gross margin calculator", "毛利率计算器", [NF("revenue", "Revenue", "收入", 120000, 0, 1e12, 0.01), NF("cogs", "Cost of goods sold", "销售成本", 68000, 0, 1e12, 0.01)], [["Gross profit", "毛利润", "revenue-cogs"], ["Gross margin", "毛利率", "(revenue-cogs)/revenue*100", "%"]]],
  ["operating-margin-calculator", "Operating margin calculator", "营业利润率计算器", [NF("revenue", "Revenue", "收入", 120000, 0, 1e12, 0.01), NF("operatingIncome", "Operating income", "营业利润", 18000, -1e12, 1e12, 0.01)], [["Operating margin", "营业利润率", "operatingIncome/revenue*100", "%"]]],
  ["inventory-turnover-calculator", "Inventory turnover calculator", "库存周转率计算器", [NF("cogs", "Annual cost of goods sold", "年度销售成本", 480000, 0, 1e12, 0.01), NF("averageInventory", "Average inventory", "平均库存", 60000, 0.01, 1e12, 0.01)], [["Inventory turnover", "库存周转率", "cogs/averageInventory"], ["Days inventory outstanding", "库存周转天数", "365/(cogs/averageInventory)"]]],
  ["economic-order-quantity", "Economic order quantity", "经济订货批量", [NF("demand", "Annual demand", "年需求量", 12000, 0, 1e12, 1), NF("orderCost", "Cost per order", "每次订货成本", 50, 0, 1e9, 0.01), NF("holdingCost", "Holding cost per unit", "单位持有成本", 2, 0.0001, 1e9, 0.01)], [["EOQ", "经济订货批量", "sqrt(2*demand*orderCost/holdingCost)"]], [{ expr: "holdingCost > 0", en: "Holding cost must be positive", zh: "单位持有成本必须大于 0" }]],
  ["reorder-point-calculator", "Reorder point calculator", "再订货点计算器", [NF("dailyDemand", "Average daily demand", "日均需求", 40, 0, 1e9, 0.01), NF("leadTime", "Lead time (days)", "提前期（天）", 7, 0, 10000, 0.1), NF("safetyStock", "Safety stock", "安全库存", 50, 0, 1e9)], [["Reorder point", "再订货点", "dailyDemand*leadTime+safetyStock"]]],
  ["revenue-growth-calculator", "Revenue growth calculator", "收入增长率计算器", [NF("oldRevenue", "Previous period revenue", "上期收入", 100000, 0.01, 1e12, 0.01), NF("newRevenue", "Current period revenue", "本期收入", 125000, 0, 1e12, 0.01)], [["Absolute growth", "增长额", "newRevenue-oldRevenue"], ["Growth rate", "增长率", "(newRevenue-oldRevenue)/oldRevenue*100", "%"]], [{ expr: "oldRevenue > 0", en: "Previous revenue must be positive", zh: "上期收入必须大于 0" }]]
];
for (const [id, en, zh, fields, outputs, validations = []] of businessFormulas) {
  formula({
    category: "business", pluginId: id, en, zh,
    descEn: `Calculate ${en.toLowerCase()} locally without uploading business data.`,
    descZh: `在浏览器本地完成${zh}，不上传业务数据。`,
    fields, outputs: outputs.map(([oEn, oZh, expr, suffix]) => ({ en: oEn, zh: oZh, expr, suffix })), validations
  });
}

// Design: CSS generators and color utilities, all deterministic and local.
const designTools = [
  ["linear-gradient-generator", "Linear gradient generator", "线性渐变生成器", "gradient", [ColorF("color1", "Start color", "起始颜色", "#2563eb"), ColorF("color2", "End color", "结束颜色", "#7c3aed"), NF("angle", "Angle (degrees)", "角度", 135, -360, 360, 1)], "Generate linear-gradient CSS from two colors and an angle."],
  ["radial-gradient-generator", "Radial gradient generator", "径向渐变生成器", "radial-gradient", [ColorF("color1", "Center color", "中心颜色", "#f97316"), ColorF("color2", "Edge color", "边缘颜色", "#7c2d12"), NF("x", "Center X (%)", "中心 X（%）", 50, 0, 100), NF("y", "Center Y (%)", "中心 Y（%）", 50, 0, 100)], "Generate radial-gradient CSS with a positioned center."],
  ["conic-gradient-generator", "Conic gradient generator", "锥形渐变生成器", "conic-gradient", [ColorF("color1", "Primary color", "主色", "#0ea5e9"), ColorF("color2", "Secondary color", "辅色", "#f43f5e"), NF("angle", "Start angle", "起始角度", 0, -360, 360)], "Generate conic-gradient CSS."],
  ["box-shadow-generator", "Box shadow generator", "阴影生成器", "box-shadow", [NF("x", "Offset X", "水平偏移", 0, -200, 200), NF("y", "Offset Y", "垂直偏移", 12, -200, 200), NF("blur", "Blur", "模糊", 32, 0, 400), NF("spread", "Spread", "扩散", -8, -200, 200), ColorF("color1", "Shadow color", "阴影颜色", "#0f172a"), NF("opacity", "Opacity", "透明度", 0.18, 0, 1, 0.01), BF("inset", "Inset shadow", "内阴影")], "Generate box-shadow CSS with color and opacity controls."],
  ["text-shadow-generator", "Text shadow generator", "文字阴影生成器", "text-shadow", [NF("x", "Offset X", "水平偏移", 0, -100, 100), NF("y", "Offset Y", "垂直偏移", 2, -100, 100), NF("blur", "Blur", "模糊", 4, 0, 100), ColorF("color1", "Shadow color", "阴影颜色", "#0f172a")], "Generate text-shadow CSS."],
  ["border-radius-generator", "Border radius generator", "圆角生成器", "border-radius", [NF("tl", "Top left", "左上", 18, 0, 500), NF("tr", "Top right", "右上", 18, 0, 500), NF("br", "Bottom right", "右下", 18, 0, 500), NF("bl", "Bottom left", "左下", 18, 0, 500)], "Generate per-corner border-radius CSS."],
  ["css-transform-generator", "CSS transform generator", "CSS 变换生成器", "transform", [NF("tx", "Translate X (px)", "X 位移（px）", 0, -1000, 1000), NF("ty", "Translate Y (px)", "Y 位移（px）", 0, -1000, 1000), NF("rotate", "Rotate (degrees)", "旋转角度", 0, -3600, 3600), NF("scale", "Scale", "缩放", 1, 0.01, 100, 0.01), NF("skewX", "Skew X (degrees)", "X 倾斜", 0, -180, 180), NF("skewY", "Skew Y (degrees)", "Y 倾斜", 0, -180, 180)], "Generate a combined CSS transform."],
  ["css-transition-generator", "CSS transition generator", "CSS 过渡生成器", "transition", [TF("property", "Property", "属性", "transform"), NF("duration", "Duration (ms)", "时长（毫秒）", 250, 0, 60000), SF("easing", "Easing", "缓动", "ease", [["ease", "ease", "ease"], ["linear", "linear", "linear"], ["ease-in", "ease-in", "ease-in"], ["ease-out", "ease-out", "ease-out"], ["ease-in-out", "ease-in-out", "ease-in-out"], ["cubic-bezier(0.2, 0, 0, 1)", "Spring-like curve", "弹性曲线"]]), NF("delay", "Delay (ms)", "延迟（毫秒）", 0, 0, 60000)], "Generate CSS transition properties."],
  ["css-keyframe-animation-generator", "CSS animation generator", "CSS 动画生成器", "animation", [TF("name", "Animation name", "动画名称", "float"), NF("duration", "Duration (ms)", "时长（毫秒）", 1200, 1, 120000), SF("easing", "Easing", "缓动", "ease-in-out", [["linear", "linear", "linear"], ["ease", "ease", "ease"], ["ease-in-out", "ease-in-out", "ease-in-out"]]), NF("distance", "Travel distance (px)", "移动距离（px）", 12, 0, 500)], "Generate a floating keyframe animation and class."],
  ["css-filter-generator", "CSS filter generator", "CSS 滤镜生成器", "filter", [NF("blur", "Blur (px)", "模糊", 0, 0, 100, 0.5), NF("brightness", "Brightness (%)", "亮度（%）", 100, 0, 300), NF("contrast", "Contrast (%)", "对比度（%）", 100, 0, 300), NF("saturate", "Saturation (%)", "饱和度（%）", 100, 0, 500), NF("grayscale", "Grayscale (%)", "灰度（%）", 0, 0, 100), NF("sepia", "Sepia (%)", "褐色（%）", 0, 0, 100), NF("hue", "Hue rotate (degrees)", "色相旋转", 0, -360, 360)], "Generate a combined CSS filter."],
  ["circle-clip-path-generator", "Circle clip-path generator", "圆形裁剪路径生成器", "clip-path-circle", [NF("radius", "Radius (%)", "半径（%）", 50, 0, 100), NF("x", "Center X (%)", "中心 X（%）", 50, 0, 100), NF("y", "Center Y (%)", "中心 Y（%）", 50, 0, 100)], "Generate circular CSS clip-path."],
  ["polygon-clip-path-generator", "Polygon clip-path generator", "多边形裁剪路径生成器", "clip-path-polygon", [AF("points", "Polygon points", "多边形顶点", "50% 0, 100% 100%, 0 100%")], "Generate polygon CSS clip-path from comma-separated points."],
  ["flexbox-layout-generator", "Flexbox layout generator", "Flexbox 布局生成器", "flexbox", [SF("direction", "Direction", "方向", "row", [["row", "Row", "横向"], ["column", "Column", "纵向"], ["row-reverse", "Row reverse", "横向反向"], ["column-reverse", "Column reverse", "纵向反向"]]), SF("justify", "Justify", "主轴对齐", "space-between", [["flex-start", "Start", "起点"], ["center", "Center", "居中"], ["flex-end", "End", "终点"], ["space-between", "Between", "两端"], ["space-around", "Around", "环绕"]]), SF("align", "Align", "交叉轴对齐", "center", [["stretch", "Stretch", "拉伸"], ["flex-start", "Start", "起点"], ["center", "Center", "居中"], ["flex-end", "End", "终点"]]), SF("wrap", "Wrap", "换行", "wrap", [["nowrap", "No wrap", "不换行"], ["wrap", "Wrap", "换行"]]), NF("gap", "Gap (px)", "间距（px）", 16, 0, 500)], "Generate a responsive flexbox container."],
  ["grid-layout-generator", "CSS Grid generator", "CSS Grid 布局生成器", "grid", [TF("columns", "Columns", "列", "repeat(auto-fit, minmax(180px, 1fr))"), SF("align", "Align items", "项目对齐", "stretch", [["stretch", "Stretch", "拉伸"], ["start", "Start", "起点"], ["center", "Center", "居中"], ["end", "End", "终点"]]), NF("gap", "Gap (px)", "间距（px）", 16, 0, 500)], "Generate a responsive CSS Grid container."],
  ["glassmorphism-generator", "Glassmorphism generator", "毛玻璃效果生成器", "glassmorphism", [ColorF("color1", "Tint color", "底色", "#ffffff"), NF("opacity", "Opacity", "透明度", 0.18, 0, 1, 0.01), NF("blur", "Backdrop blur (px)", "背景模糊", 16, 0, 100), NF("radius", "Radius (px)", "圆角", 20, 0, 500)], "Generate a glassmorphism card style."],
  ["neumorphism-generator", "Neumorphism generator", "新拟态效果生成器", "neumorphism", [ColorF("color1", "Surface color", "表面颜色", "#e2e8f0"), NF("size", "Shadow size (px)", "阴影尺寸", 12, 0, 100), NF("radius", "Radius (px)", "圆角", 20, 0, 500)], "Generate a soft neumorphic surface style."],
  ["css-button-generator", "CSS button generator", "CSS 按钮生成器", "button-style", [ColorF("color1", "Background", "背景色", "#2563eb"), ColorF("textColor", "Text color", "文字颜色", "#ffffff"), NF("radius", "Radius (px)", "圆角", 12, 0, 500), NF("paddingY", "Vertical padding", "垂直内边距", 10, 0, 100), NF("paddingX", "Horizontal padding", "水平内边距", 18, 0, 200)], "Generate a reusable button CSS class."],
  ["css-card-generator", "CSS card generator", "CSS 卡片生成器", "card-style", [ColorF("color1", "Background", "背景色", "#ffffff"), NF("radius", "Radius (px)", "圆角", 20, 0, 500), NF("padding", "Padding (px)", "内边距", 24, 0, 200), NF("shadow", "Shadow size (px)", "阴影尺寸", 12, 0, 100)], "Generate a clean card style."],
  ["css-badge-generator", "CSS badge generator", "CSS 徽章生成器", "badge-style", [ColorF("color1", "Text color", "文字颜色", "#1d4ed8"), ColorF("color2", "Background", "背景色", "#dbeafe"), NF("paddingY", "Vertical padding", "垂直内边距", 4, 0, 100), NF("paddingX", "Horizontal padding", "水平内边距", 10, 0, 100), NF("fontSize", "Font size", "字号", 12, 6, 72)], "Generate a pill badge CSS class."],
  ["css-input-generator", "CSS input generator", "CSS 输入框生成器", "input-style", [ColorF("color1", "Background", "背景色", "#ffffff"), ColorF("color2", "Border color", "边框颜色", "#cbd5e1"), ColorF("textColor", "Text color", "文字颜色", "#0f172a"), ColorF("focus", "Focus color", "聚焦颜色", "#2563eb"), NF("padding", "Padding (px)", "内边距", 12, 0, 100), NF("radius", "Radius (px)", "圆角", 12, 0, 500)], "Generate an accessible input style and focus ring."],
  ["css-tooltip-generator", "CSS tooltip generator", "CSS 提示框生成器", "tooltip-style", [TF("tooltip", "Tooltip text", "提示文本", "Copy"), ColorF("color1", "Background", "背景色", "#0f172a"), ColorF("textColor", "Text color", "文字颜色", "#ffffff"), NF("padding", "Padding (px)", "内边距", 8, 0, 100), NF("radius", "Radius (px)", "圆角", 8, 0, 200)], "Generate a CSS-only tooltip."],
  ["css-spinner-generator", "CSS spinner generator", "CSS 加载动画生成器", "spinner-style", [ColorF("color1", "Active color", "活动颜色", "#2563eb"), ColorF("color2", "Track color", "轨道颜色", "#dbeafe"), NF("size", "Size (px)", "尺寸", 40, 8, 500), NF("thickness", "Thickness (px)", "粗细", 4, 1, 50), NF("duration", "Duration (ms)", "时长", 800, 100, 10000)], "Generate a rotating loading spinner."],
  ["css-skeleton-generator", "CSS skeleton generator", "CSS 骨架屏生成器", "skeleton-style", [ColorF("color1", "Base color", "基础颜色", "#e2e8f0"), ColorF("color2", "Highlight color", "高光颜色", "#f8fafc"), NF("width", "Width (%)", "宽度（%）", 100, 1, 100), NF("height", "Height (px)", "高度", 16, 1, 500), NF("radius", "Radius (px)", "圆角", 8, 0, 500), NF("duration", "Duration (ms)", "时长", 1400, 100, 10000)], "Generate an animated skeleton placeholder."],
  ["css-ribbon-generator", "CSS ribbon generator", "CSS 丝带标签生成器", "ribbon-style", [ColorF("color1", "Background", "背景色", "#f43f5e"), ColorF("textColor", "Text color", "文字颜色", "#ffffff"), NF("padding", "Padding (px)", "内边距", 8, 0, 100)], "Generate a ribbon-style label."],
  ["css-scrollbar-generator", "CSS scrollbar generator", "CSS 滚动条生成器", "scrollbar-style", [ColorF("color1", "Thumb color", "滑块颜色", "#64748b"), ColorF("color2", "Track color", "轨道颜色", "#e2e8f0"), NF("size", "Size (px)", "尺寸", 10, 2, 40)], "Generate cross-browser scrollbar styling."],
  ["color-harmony-generator", "Color harmony generator", "配色方案生成器", "color-harmony", [ColorF("color1", "Base color", "基础颜色", "#2563eb"), SF("mode", "Harmony", "配色模式", "complementary", [["complementary", "Complementary", "互补色"], ["analogous", "Analogous", "类似色"], ["triadic", "Triadic", "三角色"], ["tetradic", "Tetradic", "四角色"]])], "Generate complementary, analogous, triadic, or tetradic palettes."],
  ["color-shades-generator", "Color shades generator", "颜色暗阶生成器", "color-shades", [ColorF("color1", "Base color", "基础颜色", "#2563eb"), NF("count", "Steps", "色阶数", 8, 3, 20)], "Generate darker shades of a base color."],
  ["color-tints-generator", "Color tints generator", "颜色亮阶生成器", "color-tints", [ColorF("color1", "Base color", "基础颜色", "#2563eb"), NF("count", "Steps", "色阶数", 8, 3, 20)], "Generate lighter tints of a base color."],
  ["wcag-contrast-checker", "WCAG contrast checker", "WCAG 对比度检查器", "color-contrast", [ColorF("color1", "Foreground", "前景色", "#0f172a"), ColorF("color2", "Background", "背景色", "#ffffff")], "Calculate WCAG contrast ratio and level."],
  ["color-mixer", "Color mixer", "颜色混合器", "color-mix", [ColorF("color1", "First color", "颜色一", "#2563eb"), ColorF("color2", "Second color", "颜色二", "#f97316"), NF("amount", "Second color (%)", "颜色二比例（%）", 50, 0, 100, 1)], "Mix two colors in sRGB space."],
  ["color-blindness-simulator", "Color blindness simulator", "色盲模拟器", "color-blindness", [ColorF("color1", "Original color", "原始颜色", "#e11d48"), SF("mode", "Simulation", "模拟类型", "deuteranopia", [["protanopia", "Protanopia", "红色盲"], ["deuteranopia", "Deuteranopia", "绿色盲"], ["tritanopia", "Tritanopia", "蓝色盲"], ["achromatopsia", "Achromatopsia", "全色盲"]])], "Approximate how a color appears under common color-vision deficiencies."],
  ["color-temperature-converter", "Color temperature converter", "色温颜色转换器", "color-temperature", [NF("kelvin", "Color temperature (K)", "色温（K）", 6500, 1000, 40000, 100)], "Convert a color temperature in Kelvin to an approximate RGB hex color."],
  ["gradient-palette-extractor", "Gradient palette generator", "渐变色板生成器", "gradient-palette", [ColorF("color1", "Start color", "起始颜色", "#2563eb"), ColorF("color2", "End color", "结束颜色", "#f43f5e"), NF("count", "Colors", "颜色数量", 7, 3, 20)], "Generate evenly spaced colors between two endpoints."]
];
for (const [id, en, zh, operation, fields, desc] of designTools) {
  add({
    category: "design",
    pluginId: id,
    en,
    zh,
    descEn: desc,
    descZh: `${zh}，全部计算与生成均在浏览器本地完成。`,
    engine: "css",
    config: { operation },
    fields
  });
}

// Generators: secure random values, IDs, fake data, and decision helpers.
const generatorTools = [
  ["password-generator", "Strong password generator", "强密码生成器", "password", [NF("length", "Length", "长度", 20, 4, 256), BF("lower", "Lowercase letters", "小写字母", true), BF("upper", "Uppercase letters", "大写字母", true), BF("numbers", "Numbers", "数字", true), BF("symbols", "Symbols", "符号", true)]],
  ["passphrase-generator", "Passphrase generator", "口令短语生成器", "passphrase", [NF("count", "Words", "词数", 5, 3, 16), TF("separator", "Separator", "分隔符", "-"), BF("capitalize", "Capitalize first word", "首词首字母大写", true), BF("number", "Append a number", "追加数字", true)]],
  ["pin-generator", "PIN generator", "PIN 码生成器", "pin", [NF("length", "Digits", "位数", 6, 4, 24)]],
  ["hex-token-generator", "Hex token generator", "十六进制令牌生成器", "token", [NF("length", "Characters", "字符数", 32, 8, 256)]],
  ["custom-random-string", "Custom random string", "自定义随机字符串", "random-string", [NF("length", "Length", "长度", 24, 1, 512), TF("alphabet", "Character alphabet", "字符集", "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789")]],
  ["nanoid-generator", "NanoID generator", "NanoID 生成器", "nanoid", [NF("length", "Length", "长度", 21, 8, 64)]],
  ["cuid-generator", "CUID-style identifier generator", "CUID 风格标识符生成器", "cuid", []],
  ["mongodb-objectid-generator", "MongoDB-style ObjectID generator", "MongoDB 风格 ObjectID 生成器", "objectid", []],
  ["snowflake-id-generator", "Snowflake-style ID generator", "雪花 ID 生成器", "snowflake", []],
  ["uuid-v7-generator", "UUID v7 generator", "UUID v7 生成器", "uuid-v7", []],
  ["random-integer-generator", "Random integer generator", "随机整数生成器", "random-integer", [NF("min", "Minimum", "最小值", 1, -1e12, 1e12), NF("max", "Maximum", "最大值", 100, -1e12, 1e12)]],
  ["random-decimal-generator", "Random decimal generator", "随机小数生成器", "random-decimal", [NF("min", "Minimum", "最小值", 0, -1e12, 1e12, "any"), NF("max", "Maximum", "最大值", 1, -1e12, 1e12, "any"), NF("digits", "Decimal places", "小数位数", 4, 0, 12)]],
  ["random-hex-generator", "Random hexadecimal string", "随机十六进制字符串", "random-hex", [NF("length", "Characters", "字符数", 32, 2, 2048)]],
  ["secure-random-bytes", "Secure random bytes", "安全随机字节", "random-bytes", [NF("length", "Bytes", "字节数", 16, 1, 1024), SF("mode", "Output format", "输出格式", "hex", [["hex", "Hex", "十六进制"], ["base64", "Base64", "Base64"]])]],
  ["dice-roller", "Dice roller", "骰子投掷器", "dice", [NF("count", "Dice", "骰子数", 2, 1, 20), NF("sides", "Sides", "面数", 6, 2, 1000)]],
  ["coin-flip", "Coin flip", "硬币正反面", "coin", []],
  ["lottery-number-picker", "Lottery number picker", "彩票号码选择器", "lottery", [NF("min", "Minimum", "最小值", 1, -1e9, 1e9), NF("max", "Maximum", "最大值", 49, -1e9, 1e9), NF("count", "Numbers", "号码数量", 6, 1, 100)]],
  ["list-shuffler", "List shuffler", "列表打乱器", "shuffle", [AF("input", "List", "列表", "alpha\nbeta\ngamma\ndelta"), TF("separator", "Separator", "分隔符", "\n")]],
  ["random-choice-picker", "Random choice picker", "随机选择器", "random-choice", [AF("input", "Choices", "选项", "Option A\nOption B\nOption C")]],
  ["random-date-generator", "Random date generator", "随机日期生成器", "random-date", [TF("start", "Start date", "开始日期", "2000-01-01"), TF("end", "End date", "结束日期", "2030-12-31")]],
  ["random-ipv4-generator", "Random IPv4 generator", "随机 IPv4 生成器", "random-ip", []],
  ["fake-name-generator", "Fake name generator", "虚拟姓名生成器", "fake-name", []],
  ["fake-email-generator", "Fake email generator", "虚拟邮箱生成器", "fake-email", []],
  ["fake-phone-generator", "Fake phone number generator", "虚拟电话号码生成器", "fake-phone", []],
  ["fake-address-generator", "Fake address generator", "虚拟地址生成器", "fake-address", []],
  ["fake-company-generator", "Fake company generator", "虚拟公司名称生成器", "fake-company", [BF("suffix", "Include Inc.", "包含 Inc.", false)]],
  ["fake-job-title-generator", "Fake job title generator", "虚拟职位名称生成器", "fake-job", []],
  ["fake-username-generator", "Fake username generator", "虚拟用户名生成器", "fake-username", []]
];
for (const [id, en, zh, operation, fields] of generatorTools) {
  add({
    category: "generator",
    pluginId: id,
    en,
    zh,
    descEn: `Generate ${en.toLowerCase()} locally with browser randomness.`,
    descZh: `使用浏览器本地随机源生成${zh}。`,
    engine: "generator",
    config: { operation },
    fields
  });
}

// Images and media: 31 Canvas transformations plus 7 offline WAV generators.
const imageTools = [
  ["image-resize-by-width", "Resize image by width", "按宽度缩放图片", "resize-width", [NF("width", "Target width (px)", "目标宽度（px）", 1200, 1, 12000)], "Resize an image proportionally to a fixed width."],
  ["image-resize-by-height", "Resize image by height", "按高度缩放图片", "resize-height", [NF("height", "Target height (px)", "目标高度（px）", 800, 1, 12000)], "Resize an image proportionally to a fixed height."],
  ["image-resize-by-percent", "Resize image by percentage", "按百分比缩放图片", "resize-percent", [NF("percent", "Scale (%)", "缩放比例（%）", 50, 1, 500)], "Scale an image by percentage."],
  ["image-thumbnail-generator", "Image thumbnail generator", "图片缩略图生成器", "thumbnail", [NF("max", "Maximum edge (px)", "最长边（px）", 256, 16, 4096)], "Create a thumbnail without upscaling the source."],
  ["image-compressor", "Image compressor", "图片压缩器", "compress", [NF("quality", "Quality (%)", "质量（%）", 80, 1, 100), SF("format", "Output format", "输出格式", "image/jpeg", [["image/jpeg", "JPEG", "JPEG"], ["image/webp", "WebP", "WebP"], ["image/png", "PNG", "PNG"]])], "Re-encode an image locally with adjustable quality."],
  ["image-format-converter", "Image format converter", "图片格式转换器", "format-convert", [SF("format", "Output format", "输出格式", "image/webp", [["image/png", "PNG", "PNG"], ["image/jpeg", "JPEG", "JPEG"], ["image/webp", "WebP", "WebP"]])], "Convert an image between PNG, JPEG, and WebP."],
  ["image-cropper", "Image cropper", "图片裁剪器", "crop", [NF("x", "X offset", "X 偏移", 0, 0, 12000), NF("y", "Y offset", "Y 偏移", 0, 0, 12000), NF("width", "Width", "宽度", 800, 1, 12000), NF("height", "Height", "高度", 600, 1, 12000)], "Crop an image to a rectangular region."],
  ["image-rotator", "Image rotator", "图片旋转器", "rotate", [SF("angle", "Rotation", "旋转角度", "90", [["90", "90° clockwise", "顺时针 90°"], ["180", "180°", "180°"], ["270", "270° clockwise", "顺时针 270°"]])], "Rotate an image in 90-degree steps."],
  ["image-horizontal-flip", "Flip image horizontally", "水平翻转图片", "flip-horizontal", [], "Mirror an image left to right."],
  ["image-vertical-flip", "Flip image vertically", "垂直翻转图片", "flip-vertical", [], "Mirror an image top to bottom."],
  ["image-grayscale", "Grayscale image converter", "图片灰度转换器", "grayscale", [], "Convert an image to grayscale locally."],
  ["image-sepia", "Sepia image filter", "图片褐色滤镜", "sepia", [], "Apply a sepia filter to an image."],
  ["image-color-inverter", "Image color inverter", "图片颜色反转器", "invert", [], "Invert image colors."],
  ["image-brightness-adjuster", "Image brightness adjuster", "图片亮度调整器", "brightness", [NF("amount", "Brightness (%)", "亮度（%）", 120, 0, 300)], "Adjust image brightness."],
  ["image-contrast-adjuster", "Image contrast adjuster", "图片对比度调整器", "contrast", [NF("amount", "Contrast (%)", "对比度（%）", 130, 0, 300)], "Adjust image contrast."],
  ["image-saturation-adjuster", "Image saturation adjuster", "图片饱和度调整器", "saturation", [NF("amount", "Saturation (%)", "饱和度（%）", 140, 0, 300)], "Adjust image color saturation."],
  ["image-hue-rotator", "Image hue rotator", "图片色相旋转器", "hue-rotate", [NF("degrees", "Hue rotation (degrees)", "色相旋转", 90, -180, 180)], "Rotate image hue."],
  ["image-blur", "Image blur tool", "图片模糊工具", "blur", [NF("radius", "Blur radius (px)", "模糊半径（px）", 4, 0, 50, 0.5)], "Apply a local Gaussian blur."],
  ["image-pixelator", "Image pixelator", "图片像素化工具", "pixelate", [NF("size", "Pixel size", "像素尺寸", 12, 2, 200)], "Create a pixelated mosaic effect."],
  ["image-rounded-corners", "Image rounded corners", "图片圆角工具", "rounded-corners", [NF("radius", "Corner radius (px)", "圆角半径（px）", 32, 0, 1000)], "Apply transparent rounded corners to an image."],
  ["image-text-watermark", "Image text watermark", "图片文字水印", "watermark-text", [TF("text", "Watermark text", "水印文字", "OmniTools"), NF("size", "Font size (px)", "字号（px）", 28, 8, 300), ColorF("color", "Text color", "文字颜色", "#ffffff"), NF("opacity", "Opacity", "透明度", 0.65, 0.05, 1, 0.05)], "Add text watermarking without uploading the image."],
  ["image-border", "Image border tool", "图片边框工具", "border", [NF("size", "Border size (px)", "边框尺寸（px）", 16, 0, 500), ColorF("color", "Border color", "边框颜色", "#ffffff")], "Add a solid border around an image."],
  ["image-background-fill", "Transparent image background filler", "透明图片背景填充器", "background-fill", [ColorF("color", "Background color", "背景颜色", "#ffffff")], "Flatten a transparent image onto a solid color."],
  ["image-duotone", "Duotone image effect", "图片双色调效果", "duotone", [ColorF("dark", "Dark color", "暗部颜色", "#0f172a"), ColorF("light", "Light color", "亮部颜色", "#f8fafc")], "Map image luminance between two colors."],
  ["image-vignette", "Image vignette effect", "图片暗角效果", "vignette", [NF("strength", "Strength", "强度", 0.55, 0, 1, 0.05)], "Add a radial vignette around the image edges."],
  ["image-mirror-effect", "Mirror image effect", "图片镜像效果", "mirror", [], "Create a side-by-side mirrored copy."],
  ["image-to-ascii", "Image to ASCII art", "图片转 ASCII 艺术", "ascii-art", [NF("width", "ASCII width", "ASCII 宽度", 100, 20, 240), TF("ramp", "Brightness ramp", "亮度字符", "@%#*+=-:. ")], "Convert image luminance to text characters."],
  ["image-palette-extractor", "Image palette extractor", "图片调色板提取器", "palette-extract", [NF("count", "Colors", "颜色数量", 6, 3, 16)], "Extract dominant approximate colors from an image."],
  ["favicon-generator", "Square favicon generator", "方形 Favicon 生成器", "favicon", [NF("size", "Size (px)", "尺寸（px）", 64, 16, 512)], "Crop an image to a centered square and export PNG."],
  ["image-base64-data-url", "Image to Base64 data URL", "图片转 Base64 Data URL", "base64-data-url", [], "Show the selected image as a copyable data URL without uploading it."],
  ["image-metadata-viewer", "Local image metadata viewer", "本地图片元数据查看器", "metadata", [], "Inspect local dimensions, MIME type, aspect ratio, and estimated bytes."]
];
for (const [id, en, zh, operation, fields, desc] of imageTools) {
  add({
    category: "images-media",
    pluginId: id,
    en,
    zh,
    descEn: desc,
    descZh: `${zh}，图片只在本页浏览器内存中处理。`,
    engine: "image",
    config: { operation },
    fields
  });
}

const audioTools = [
  ["tone-generator", "Audio tone generator", "音频测试音生成器", "tone", [NF("frequency", "Frequency (Hz)", "频率（Hz）", 440, 20, 18000), NF("duration", "Duration (seconds)", "时长（秒）", 1.5, 0.1, 8, 0.1), NF("volume", "Volume", "音量", 0.35, 0.01, 1, 0.01), SF("wave", "Waveform", "波形", "sine", [["sine", "Sine", "正弦"], ["square", "Square", "方波"], ["triangle", "Triangle", "三角波"], ["saw", "Saw", "锯齿波"]])]],
  ["white-noise-generator", "White noise generator", "白噪声生成器", "noise", [NF("duration", "Duration (seconds)", "时长（秒）", 3, 0.1, 8, 0.1), NF("volume", "Volume", "音量", 0.25, 0.01, 1, 0.01)]],
  ["binaural-beat-generator", "Binaural beat generator", "双耳节拍生成器", "binaural", [NF("leftFrequency", "Left frequency (Hz)", "左耳频率（Hz）", 440, 40, 1500), NF("rightFrequency", "Right frequency (Hz)", "右耳频率（Hz）", 448, 40, 1500), NF("duration", "Duration (seconds)", "时长（秒）", 3, 0.1, 8, 0.1), NF("volume", "Volume", "音量", 0.25, 0.01, 1, 0.01)]],
  ["metronome-track-generator", "Metronome click track", "节拍器音轨生成器", "metronome", [NF("bpm", "Tempo (BPM)", "速度（BPM）", 120, 30, 300), NF("beats", "Beats", "拍数", 8, 1, 64), NF("accentEvery", "Accent every N beats", "每 N 拍重音", 4, 1, 16), NF("volume", "Volume", "音量", 0.35, 0.01, 1, 0.01)]],
  ["chord-tone-generator", "Chord tone generator", "和弦音生成器", "chord", [NF("root", "Root frequency (Hz)", "根音频率（Hz）", 261.63, 50, 1500, 0.01), SF("type", "Chord type", "和弦类型", "major", [["major", "Major", "大三和弦"], ["minor", "Minor", "小三和弦"], ["dominant7", "Dominant 7th", "属七和弦"]]), NF("duration", "Duration (seconds)", "时长（秒）", 2, 0.1, 8, 0.1), NF("volume", "Volume", "音量", 0.25, 0.01, 1, 0.01)]],
  ["frequency-sweep-generator", "Frequency sweep generator", "扫频音生成器", "sweep", [NF("startFrequency", "Start frequency (Hz)", "起始频率（Hz）", 220, 20, 18000), NF("endFrequency", "End frequency (Hz)", "结束频率（Hz）", 1760, 20, 18000), NF("duration", "Duration (seconds)", "时长（秒）", 3, 0.1, 8, 0.1), NF("volume", "Volume", "音量", 0.3, 0.01, 1, 0.01)]],
  ["dtmf-tone-generator", "DTMF keypad tone generator", "DTMF 按键音生成器", "dtmf", [TF("digit", "Keypad character", "按键字符", "5"), NF("duration", "Duration (seconds)", "时长（秒）", 0.35, 0.1, 2, 0.05), NF("volume", "Volume", "音量", 0.3, 0.01, 1, 0.01)]]
];
for (const [id, en, zh, operation, fields] of audioTools) {
  add({
    category: "images-media",
    pluginId: id,
    en,
    zh,
    descEn: `Generate a downloadable ${en.toLowerCase()} as PCM WAV in the browser.`,
    descZh: `在浏览器本地生成可下载的${zh}（PCM WAV）。`,
    engine: "audio",
    config: { operation },
    fields
  });
}

// Productivity: planning calculations and reusable work templates.
const productivityFormulas = [
  ["pomodoro-plan-calculator", "Pomodoro plan calculator", "番茄钟计划计算器", [NF("tasks", "Tasks", "任务数", 4, 1, 100), NF("minutesPerTask", "Focus minutes per task", "每任务专注分钟", 25, 1, 240), NF("breakMinutes", "Break minutes", "休息分钟", 5, 0, 120)], [["Focus sessions", "专注轮次", "tasks"], ["Total focus time", "总专注分钟", "tasks*minutesPerTask"], ["Total break time", "总休息分钟", "tasks*breakMinutes"], ["Total elapsed", "总耗时分钟", "tasks*(minutesPerTask+breakMinutes)"]]],
  ["meeting-cost-calculator", "Meeting cost calculator", "会议成本计算器", [NF("attendees", "Attendees", "参会人数", 6, 1, 10000), NF("hourlyRate", "Average hourly cost", "平均小时成本", 45, 0, 1e9, 0.01), NF("minutes", "Duration (minutes)", "会议时长（分钟）", 45, 1, 1440)], [["Meeting cost", "会议成本", "attendees*hourlyRate*minutes/60"], ["Person-hours", "人时", "attendees*minutes/60"]]],
  ["sprint-capacity-calculator", "Sprint capacity calculator", "迭代容量计算器", [NF("people", "Team members", "团队人数", 6, 1, 1000), NF("days", "Working days", "工作天数", 10, 1, 365), NF("hoursPerDay", "Hours per day", "每日工时", 6, 0, 24, 0.1), NF("focusFactor", "Focus factor (%)", "专注系数（%）", 70, 0, 100, 1)], [["Available person-hours", "可用人时", "people*days*hoursPerDay*focusFactor/100"], ["Available person-days", "可用人天", "people*days*hoursPerDay*focusFactor/100/hoursPerDay"]]],
  ["sprint-velocity-calculator", "Sprint completion rate", "迭代完成率计算器", [NF("committed", "Committed points", "承诺点数", 50, 0, 1e9), NF("completed", "Completed points", "完成点数", 42, 0, 1e9)], [["Completion rate", "完成率", "completed/committed*100", "%"], ["Remaining points", "剩余点数", "max(0,committed-completed)"]], [{ expr: "committed > 0", en: "Committed points must be positive", zh: "承诺点数必须大于 0" }]],
  ["three-point-estimate", "Three-point estimate calculator", "三点估算计算器", [NF("optimistic", "Optimistic", "乐观值", 3, 0, 1e9, 0.1), NF("likely", "Most likely", "最可能值", 5, 0, 1e9, 0.1), NF("pessimistic", "Pessimistic", "悲观值", 11, 0, 1e9, 0.1)], [["PERT estimate", "PERT 估算", "(optimistic+4*likely+pessimistic)/6"], ["Standard deviation", "标准差", "(pessimistic-optimistic)/6"]]],
  ["billable-hours-calculator", "Billable hours calculator", "可计费工时计算器", [NF("totalHours", "Total hours", "总工时", 40, 0, 10000, 0.1), NF("billablePercent", "Billable percent (%)", "可计费比例（%）", 75, 0, 100, 1)], [["Billable hours", "可计费工时", "totalHours*billablePercent/100"], ["Non-billable hours", "非计费工时", "totalHours*(1-billablePercent/100)"]]],
  ["reading-time-calculator", "Reading time calculator", "阅读时间计算器", [NF("words", "Word count", "字数", 2500, 0, 1e9), NF("wpm", "Reading speed (words/min)", "阅读速度（词/分）", 220, 1, 5000)], [["Reading minutes", "阅读分钟", "words/wpm"], ["Reading time", "阅读小时", "words/wpm/60"]]],
  ["wsjf-score-calculator", "WSJF priority calculator", "WSJF 优先级计算器", [NF("costOfDelay", "Cost of delay", "延迟成本", 40, 0, 1e9, 0.1), NF("jobSize", "Job size", "工作量", 8, 0.01, 1e9, 0.1)], [["WSJF score", "WSJF 分数", "costOfDelay/jobSize"]], [{ expr: "jobSize > 0", en: "Job size must be positive", zh: "工作量必须大于 0" }]],
  ["project-buffer-calculator", "Project buffer calculator", "项目缓冲计算器", [NF("estimate", "Base estimate (days)", "基础估算（天）", 20, 0, 1e9, 0.1), NF("riskPercent", "Risk buffer (%)", "风险缓冲（%）", 20, 0, 500, 1)], [["Buffer", "缓冲", "estimate*riskPercent/100"], ["Committed estimate", "承诺估算", "estimate*(1+riskPercent/100)"]]],
  ["hourly-rate-to-salary", "Hourly rate to annual salary", "时薪转年薪", [NF("hourly", "Hourly rate", "时薪", 40, 0, 1e12, 0.01), NF("hoursPerWeek", "Hours per week", "每周工时", 40, 0, 168, 0.1), NF("weeksPerYear", "Paid weeks per year", "每年计薪周数", 52, 0, 53, 1)], [["Annual salary", "年薪", "hourly*hoursPerWeek*weeksPerYear"], ["Monthly equivalent", "月薪等值", "hourly*hoursPerWeek*weeksPerYear/12"]]],
  ["salary-to-hourly-rate", "Annual salary to hourly rate", "年薪转时薪", [NF("annual", "Annual salary", "年薪", 80000, 0, 1e12, 0.01), NF("hoursPerWeek", "Hours per week", "每周工时", 40, 0.01, 168, 0.1), NF("weeksPerYear", "Paid weeks per year", "每年计薪周数", 52, 1, 53, 1)], [["Hourly equivalent", "时薪等值", "annual/(hoursPerWeek*weeksPerYear)"]]],
  ["invoice-total-calculator", "Invoice total calculator", "发票总额计算器", [NF("hours", "Hours", "工时", 12, 0, 1000000, 0.1), NF("rate", "Hourly rate", "时薪", 75, 0, 1e9, 0.01), NF("tax", "Tax (%)", "税率（%）", 10, 0, 100, 0.01)], [["Subtotal", "小计", "hours*rate"], ["Tax", "税额", "hours*rate*tax/100"], ["Invoice total", "发票总额", "hours*rate*(1+tax/100)"]]]
];
for (const [id, en, zh, fields, outputs, validations = []] of productivityFormulas) {
  formula({
    category: "productivity",
    pluginId: id,
    en,
    zh,
    descEn: `Calculate ${en.toLowerCase()} locally.`,
    descZh: `在浏览器本地完成${zh}。`,
    fields,
    outputs: outputs.map(([oEn, oZh, expr, suffix]) => ({ en: oEn, zh: oZh, expr, suffix })),
    validations
  });
}

const productivityTemplates = [
  ["pomodoro-session-template", "Pomodoro session template", "番茄工作法模板", "Focus on {{task}} for {{focus}} minutes.\n\nDone when:\n- {{done1}}\n- {{done2}}\n\nBreak for {{break}} minutes and record the next step.", [TF("task", "Task", "任务", "finish the tool specification"), NF("focus", "Focus minutes", "专注分钟", 25, 1, 240), NF("break", "Break minutes", "休息分钟", 5, 0, 120), TF("done1", "Done criterion 1", "完成标准 1", "implementation is complete"), TF("done2", "Done criterion 2", "完成标准 2", "tests pass")]],
  ["meeting-agenda-template", "Meeting agenda generator", "会议议程生成器", "## {{title}}\n\n**Goal:** {{goal}}\n**Time:** {{duration}} minutes\n\n1. Context — {{contextMinutes}} min\n2. Discussion — {{discussionMinutes}} min\n3. Decisions — {{decisionMinutes}} min\n4. Actions and owners — {{actionMinutes}} min", [TF("title", "Meeting title", "会议主题", "Weekly planning"), TF("goal", "Goal", "目标", "Align on the week's priorities"), NF("duration", "Duration (minutes)", "时长（分钟）", 30, 1, 480), NF("contextMinutes", "Context minutes", "背景分钟", 5, 0, 480), NF("discussionMinutes", "Discussion minutes", "讨论分钟", 15, 0, 480), NF("decisionMinutes", "Decision minutes", "决策分钟", 5, 0, 480), NF("actionMinutes", "Actions minutes", "行动分钟", 5, 0, 480)]],
  ["retrospective-template", "Sprint retrospective template", "迭代回顾模板", "## What went well\n- {{well1}}\n- {{well2}}\n\n## What should improve\n- {{improve1}}\n- {{improve2}}\n\n## Action items\n- [ ] {{action1}} — {{owner1}}\n- [ ] {{action2}} — {{owner2}}", [TF("well1", "What went well 1", "做得好 1", "Clear requirements"), TF("well2", "What went well 2", "做得好 2", "Fast feedback"), TF("improve1", "Improvement 1", "待改进 1", "Earlier risk checks"), TF("improve2", "Improvement 2", "待改进 2", "Smaller review batches"), TF("action1", "Action 1", "行动 1", "Add a review checklist"), TF("owner1", "Owner 1", "负责人 1", "Team"), TF("action2", "Action 2", "行动 2", "Confirm acceptance criteria"), TF("owner2", "Owner 2", "负责人 2", "Product")]],
  ["user-story-template", "User story generator", "用户故事生成器", "As a {{role}}, I want {{capability}}, so that {{benefit}}.\n\n### Acceptance criteria\n- Given {{given}}, when {{when}}, then {{then}}.\n- Given an invalid input, the tool shows a clear local error.", [TF("role", "Role", "角色", "browser user"), TF("capability", "Capability", "能力", "convert values privately"), TF("benefit", "Benefit", "价值", "my data stays local"), TF("given", "Given", "前置条件", "the tool is open"), TF("when", "When", "操作", "I enter a valid value"), TF("then", "Then", "结果", "the result appears immediately")]],
  ["bug-triage-template", "Bug triage template", "缺陷分诊模板", "### Severity\n{{severity}}\n\n### Impact\n{{impact}}\n\n### Reproduction\n1. {{step1}}\n2. {{step2}}\n\n### Suspected area\n{{area}}\n\n### Next action\n{{action}}", [TF("severity", "Severity", "严重程度", "Medium"), TF("impact", "Impact", "影响", "Affected users see an incorrect result."), TF("step1", "Step 1", "步骤 1", "Open the tool"), TF("step2", "Step 2", "步骤 2", "Enter the failing input"), TF("area", "Area", "模块", "input validation"), TF("action", "Next action", "下一步", "Add a focused regression test")]],
  ["pull-request-review-checklist", "PR review checklist generator", "PR 审查清单生成器", "## Review focus\n\n- [ ] {{check1}}\n- [ ] {{check2}}\n- [ ] {{check3}}\n- [ ] Regression risk considered for {{riskArea}}\n- [ ] Verification commands match the changed surface", [TF("check1", "Check 1", "检查 1", "Behavior matches the issue"), TF("check2", "Check 2", "检查 2", "Tests cover edge cases"), TF("check3", "Check 3", "检查 3", "Security and privacy boundaries remain intact"), TF("riskArea", "Risk area", "风险区域", "shared UI")]],
  ["daily-planner-template", "Daily planner template", "每日计划模板", "# {{date}}\n\n## Top outcomes\n1. {{outcome1}}\n2. {{outcome2}}\n3. {{outcome3}}\n\n## Time blocks\n- Morning: {{morning}}\n- Afternoon: {{afternoon}}\n\n## End-of-day check\n- [ ] Record decisions\n- [ ] Capture follow-ups", [DF("date", "Date", "日期", "2027-01-01"), TF("outcome1", "Outcome 1", "成果 1", "Finish the primary task"), TF("outcome2", "Outcome 2", "成果 2", "Review incoming work"), TF("outcome3", "Outcome 3", "成果 3", "Document the outcome"), TF("morning", "Morning focus", "上午重点", "Deep work"), TF("afternoon", "Afternoon focus", "下午重点", "Review and coordination")]],
  ["weekly-review-template", "Weekly review template", "每周回顾模板", "## Wins\n- {{win}}\n\n## Metrics\n- {{metric}}\n\n## Blockers\n- {{blocker}}\n\n## Next week\n- [ ] {{next}}", [TF("win", "Win", "本周成果", "Delivered the planned milestone"), TF("metric", "Metric", "指标", "85% completion"), TF("blocker", "Blocker", "阻碍", "Waiting for feedback"), TF("next", "Next priority", "下周重点", "Resolve the top blocker")]],
  ["decision-log-template", "Decision log template", "决策记录模板", "## Decision\n{{decision}}\n\n## Context\n{{context}}\n\n## Options considered\n- {{option1}}\n- {{option2}}\n\n## Consequences\n{{consequences}}\n\n## Review date\n{{reviewDate}}", [TF("decision", "Decision", "决策", "Use a shared tool runtime"), TF("context", "Context", "背景", "Multiple tools repeat the same form logic."), TF("option1", "Option 1", "方案 1", "Duplicate independent UI"), TF("option2", "Option 2", "方案 2", "Share declarative engines"), TF("consequences", "Consequences", "后果", "Smaller bundles and consistent tests."), DF("reviewDate", "Review date", "复查日期", "2027-02-01")]],
  ["risk-register-template", "Risk register entry", "风险登记模板", "### Risk\n{{risk}}\n\n- **Probability:** {{probability}}\n- **Impact:** {{impact}}\n- **Owner:** {{owner}}\n- **Mitigation:** {{mitigation}}\n- **Trigger:** {{trigger}}", [TF("risk", "Risk", "风险", "The release artifact exceeds the size budget."), SF("probability", "Probability", "概率", "medium", [["low", "Low", "低"], ["medium", "Medium", "中"], ["high", "High", "高"]]), SF("impact", "Impact", "影响", "high", [["low", "Low", "低"], ["medium", "Medium", "中"], ["high", "High", "高"]]), TF("owner", "Owner", "负责人", "Release owner"), TF("mitigation", "Mitigation", "缓解措施", "Measure the artifact after the first batch."), TF("trigger", "Trigger", "触发条件", "Tar exceeds 95 MiB.")]],
  ["meeting-notes-template", "Meeting notes template", "会议记录模板", "# {{title}}\n\n**Attendees:** {{attendees}}\n\n## Discussion\n- {{point1}}\n- {{point2}}\n\n## Decisions\n- {{decision}}\n\n## Action items\n- [ ] {{action}} — {{owner}} — {{due}}", [TF("title", "Title", "标题", "Product sync"), TF("attendees", "Attendees", "参会人", "Alex, Sam"), TF("point1", "Discussion point 1", "讨论点 1", "Reviewed milestones"), TF("point2", "Discussion point 2", "讨论点 2", "Confirmed next steps"), TF("decision", "Decision", "决定", "Proceed with the selected approach"), TF("action", "Action", "行动", "Share the updated plan"), TF("owner", "Owner", "负责人", "Alex"), DF("due", "Due date", "截止日期", "2027-01-08")]],
  ["release-checklist-template", "Release checklist generator", "发布检查清单生成器", "## Release {{version}}\n\n- [ ] {{check1}}\n- [ ] {{check2}}\n- [ ] {{check3}}\n- [ ] Rollback target: {{rollback}}\n- [ ] Release notes are reviewed", [TF("version", "Version", "版本", "1.0.0"), TF("check1", "Check 1", "检查 1", "Tests pass"), TF("check2", "Check 2", "检查 2", "Artifact checksum matches"), TF("check3", "Check 3", "检查 3", "Smoke test passes"), TF("rollback", "Rollback target", "回滚目标", "previous immutable release")]]
];
for (const [id, en, zh, template, fields] of productivityTemplates) {
  templateTool({
    category: "productivity",
    pluginId: id,
    en,
    zh,
    descEn: `Generate a structured ${en.toLowerCase()} from local fields.`,
    descZh: `通过本地字段生成${zh}。`,
    template,
    fields
  });
}

// AI helpers: offline prompt builders; no model or service API is called.
const aiTemplates = [
  ["create-prompt-builder", "CREATE prompt builder", "CREATE 提示词生成器", "Context: {{context}}\nRole: {{role}}\nExamples: {{examples}}\nTask: {{task}}\nExpectation: {{expectation}}", [AF("context", "Context", "背景", "Describe the product and audience."), TF("role", "Role", "角色", "Senior product writer"), AF("examples", "Examples", "示例", "Paste one concise good example."), AF("task", "Task", "任务", "Write a 100-word feature announcement."), TF("expectation", "Expectation", "期望", "Clear, accurate, no hype")]],
  ["code-review-prompt", "Code review prompt generator", "代码审查提示词生成器", "Review the following {{language}} change for correctness, security, maintainability, and missing tests.\n\nProject context: {{context}}\nConstraints: {{constraints}}\n\n```{{language}}\n{{code}}\n```\n\nReturn findings ordered by severity with file references and concrete fixes.", [TF("language", "Language", "语言", "TypeScript"), TF("context", "Project context", "项目背景", "Browser-local React plugin"), TF("constraints", "Constraints", "约束", "No network calls or persistent storage"), AF("code", "Code", "代码", "export function example(value: number) { return value * 2; }")]],
  ["bug-analysis-prompt", "Bug analysis prompt generator", "缺陷分析提示词生成器", "Analyze this bug and propose the smallest verified fix.\n\nExpected: {{expected}}\nActual: {{actual}}\nSteps: {{steps}}\nEnvironment: {{environment}}\n\nIdentify likely causes, missing evidence, and the exact test to add.", [TF("expected", "Expected", "预期", "The form saves valid input."), TF("actual", "Actual", "实际", "The form displays an error."), AF("steps", "Steps", "步骤", "1. Open the form\n2. Enter valid data\n3. Submit"), TF("environment", "Environment", "环境", "Chrome 130 on Linux")]],
  ["test-case-prompt", "Test case prompt generator", "测试用例提示词生成器", "Generate unit and browser test cases for {{feature}}.\n\nInputs: {{inputs}}\nRisks: {{risks}}\nTest stack: {{stack}}\n\nCover normal behavior, boundaries, invalid input, and regression risk. Return test names and concrete assertions.", [TF("feature", "Feature", "功能", "unit converter"), TF("inputs", "Inputs", "输入", "value, source unit, target unit"), TF("risks", "Risks", "风险", "negative values and very large values"), TF("stack", "Test stack", "测试栈", "Vitest and Playwright")]],
  ["sql-query-prompt", "SQL query prompt generator", "SQL 查询提示词生成器", "Write a {{dialect}} query.\n\nSchema:\n{{schema}}\n\nGoal: {{goal}}\nConstraints: {{constraints}}\n\nExplain assumptions and include an index recommendation when useful.", [TF("dialect", "SQL dialect", "SQL 方言", "PostgreSQL"), AF("schema", "Schema", "表结构", "users(id, email, created_at)\norders(id, user_id, total_cents, created_at)"), AF("goal", "Goal", "目标", "Find users with no orders in the last 30 days."), TF("constraints", "Constraints", "约束", "Read-only query; avoid SELECT *")]],
  ["regex-builder-prompt", "Regex builder prompt generator", "正则生成提示词生成器", "Create a {{flavor}} regular expression that matches {{target}} and rejects {{rejects}}.\n\nExamples to match:\n{{matches}}\nExamples to reject:\n{{rejectsExamples}}\n\nExplain each group and flag, then provide test cases.", [TF("flavor", "Regex flavor", "正则引擎", "JavaScript Unicode"), TF("target", "Target", "匹配目标", "semantic version strings"), TF("rejects", "Reject", "排除", "incomplete versions"), AF("matches", "Positive examples", "正例", "1.2.3\n2.0.0-beta.1"), AF("rejectsExamples", "Negative examples", "反例", "1.2\nv1.2.3")]],
  ["translation-prompt", "Translation prompt generator", "翻译提示词生成器", "Translate from {{source}} to {{target}}.\n\nAudience: {{audience}}\nTone: {{tone}}\nGlossary: {{glossary}}\n\nPreserve meaning, formatting, code, and product names. Flag ambiguous phrases.\n\nText:\n{{text}}", [TF("source", "Source language", "源语言", "Chinese"), TF("target", "Target language", "目标语言", "English"), TF("audience", "Audience", "读者", "software developers"), TF("tone", "Tone", "语气", "concise and natural"), TF("glossary", "Glossary", "术语表", "OmniTools = OmniTools"), AF("text", "Text", "文本", "粘贴待翻译文本")]],
  ["summarization-prompt", "Summarization prompt generator", "摘要提示词生成器", "Summarize the text for {{audience}} in {{length}}.\n\nFocus on: {{focus}}\nOmit: {{omit}}\nReturn: {{format}}\n\nText:\n{{text}}", [TF("audience", "Audience", "读者", "engineering managers"), TF("length", "Length", "长度", "five bullet points"), TF("focus", "Focus", "重点", "decisions, risks, and next steps"), TF("omit", "Omit", "省略", "repetitive background"), TF("format", "Output format", "输出格式", "bullets followed by action items"), AF("text", "Text", "文本", "粘贴待总结文本")]],
  ["seo-outline-prompt", "SEO outline prompt generator", "SEO 大纲提示词生成器", "Create an SEO content outline for the keyword \"{{keyword}}\".\n\nAudience: {{audience}}\nIntent: {{intent}}\nTone: {{tone}}\n\nInclude title options, search intent, H2/H3 outline, FAQs, internal-link ideas, and metadata suggestions. Do not invent statistics.", [TF("keyword", "Primary keyword", "核心关键词", "local browser tools"), TF("audience", "Audience", "读者", "privacy-conscious professionals"), TF("intent", "Search intent", "搜索意图", "commercial investigation"), TF("tone", "Tone", "语气", "practical and trustworthy")]],
  ["email-draft-prompt", "Email draft prompt generator", "邮件草稿提示词生成器", "Draft an email.\n\nRecipient: {{recipient}}\nPurpose: {{purpose}}\nKey points: {{points}}\nTone: {{tone}}\nLength: {{length}}\n\nReturn a subject line, concise body, and clear call to action.", [TF("recipient", "Recipient", "收件人", "project stakeholder"), TF("purpose", "Purpose", "目的", "share the revised timeline"), AF("points", "Key points", "要点", "New completion date\nReason for the change\nNext decision needed"), TF("tone", "Tone", "语气", "professional and direct"), TF("length", "Length", "长度", "under 150 words")]],
  ["product-description-prompt", "Product description prompt generator", "产品描述提示词生成器", "Write a product description for {{product}}.\n\nAudience: {{audience}}\nProblem: {{problem}}\nBenefits: {{benefits}}\nKeywords: {{keywords}}\nTone: {{tone}}\n\nAvoid unsupported claims. Include one short call to action.", [TF("product", "Product", "产品", "OmniTools"), TF("audience", "Audience", "目标用户", "privacy-conscious teams"), TF("problem", "Problem", "解决问题", "Sensitive data is copied into online utilities."), TF("benefits", "Benefits", "核心价值", "Runs locally, isolated sandbox, bilingual"), TF("keywords", "Keywords", "关键词", "browser tools, privacy, offline"), TF("tone", "Tone", "语气", "clear and factual")]],
  ["image-prompt-generator", "Image prompt generator", "图像提示词生成器", "Create an image prompt for a {{style}} illustration.\n\nSubject: {{subject}}\nSetting: {{setting}}\nComposition: {{composition}}\nLighting: {{lighting}}\nPalette: {{palette}}\nConstraints: {{constraints}}\n\nReturn a concise positive prompt and a negative prompt.", [TF("style", "Style", "风格", "clean editorial vector"), TF("subject", "Subject", "主体", "a collection of browser tool icons"), TF("setting", "Setting", "场景", "minimal workspace"), TF("composition", "Composition", "构图", "balanced wide banner"), TF("lighting", "Lighting", "光线", "soft daylight"), TF("palette", "Palette", "配色", "blue, violet, warm white"), TF("constraints", "Constraints", "约束", "no text, no logos")]],
  ["system-prompt-generator", "System prompt generator", "系统提示词生成器", "You are {{role}}.\n\nGoal: {{goal}}\nAudience: {{audience}}\nMust do: {{must}}\nMust not do: {{mustNot}}\nOutput format: {{format}}\nWhen information is missing, ask one focused question.", [TF("role", "Role", "角色", "a careful technical assistant"), TF("goal", "Goal", "目标", "help reviewers understand code changes"), TF("audience", "Audience", "对象", "software engineers"), AF("must", "Must do", "必须", "Use concrete evidence\nState uncertainty"), AF("mustNot", "Must not do", "禁止", "Do not invent file names\nDo not expose secrets"), TF("format", "Output format", "输出格式", "short sections with bullets")]],
  ["json-output-prompt", "JSON output prompt generator", "JSON 输出提示词生成器", "Return valid JSON only for this task: {{task}}.\n\nUse this shape:\n{{schema}}\n\nRules: {{rules}}", [AF("task", "Task", "任务", "Extract action items from meeting notes."), AF("schema", "JSON shape", "JSON 结构", '{"items":[{"owner":"string","action":"string","due":"string"}]}'), TF("rules", "Rules", "规则", "Do not include Markdown fences or commentary.")]]
];
for (const [id, en, zh, template, fields] of aiTemplates) {
  templateTool({
    category: "ai",
    pluginId: id,
    en,
    zh,
    descEn: `Build a reusable ${en.toLowerCase()} without calling any AI service.`,
    descZh: `无需调用任何 AI 服务，在本地生成${zh}。`,
    template,
    fields,
    source: "rd163 Web 应用",
    sourceRef: "rd163.com/posts/open-source-tools/ Web 应用 · 纯前端提示词工具需求"
  });
}

// Health: pure formulas and date estimates for general wellness education.
const healthFormulas = [
  ["bmi-calculator", "BMI calculator", "BMI 计算器", [NF("weight", "Weight (kg)", "体重（kg）", 70, 1, 500, 0.1), NF("height", "Height (cm)", "身高（cm）", 175, 50, 300, 0.1)], [["Body mass index", "身体质量指数", "weight/(height/100)^2"], ["Weight at BMI 22", "BMI 22 对应体重", "22*(height/100)^2", "kg"]]],
  ["bmr-calculator", "Basal metabolic rate", "基础代谢率计算器", [NF("weight", "Weight (kg)", "体重（kg）", 70, 1, 500, 0.1), NF("height", "Height (cm)", "身高（cm）", 175, 50, 300, 0.1), NF("age", "Age", "年龄", 30, 1, 120), SF("sex", "Formula sex", "公式性别", "1", [["1", "Male", "男性"], ["0", "Female", "女性"]])], [["Basal metabolic rate", "基础代谢率", "if(sex==1,10*weight+6.25*height-5*age+5,10*weight+6.25*height-5*age-161)", "kcal/day"]]],
  ["tdee-calculator", "TDEE calculator", "每日总能量消耗计算器", [NF("weight", "Weight (kg)", "体重（kg）", 70, 1, 500, 0.1), NF("height", "Height (cm)", "身高（cm）", 175, 50, 300, 0.1), NF("age", "Age", "年龄", 30, 1, 120), SF("sex", "Formula sex", "公式性别", "1", [["1", "Male", "男性"], ["0", "Female", "女性"]]), SF("activity", "Activity factor", "活动系数", "1.55", [["1.2", "Sedentary", "久坐"], ["1.375", "Light", "轻度"], ["1.55", "Moderate", "中度"], ["1.725", "Very active", "高度"], ["1.9", "Extreme", "极高"]])], [["Basal metabolic rate", "基础代谢率", "if(sex==1,10*weight+6.25*height-5*age+5,10*weight+6.25*height-5*age-161)", "kcal/day"], ["Total daily energy expenditure", "每日总能量消耗", "(if(sex==1,10*weight+6.25*height-5*age+5,10*weight+6.25*height-5*age-161))*activity", "kcal/day"]]],
  ["navy-body-fat-calculator", "Navy body fat calculator", "美国海军体脂计算器", [SF("sex", "Formula sex", "公式性别", "1", [["1", "Male", "男性"], ["0", "Female", "女性"]]), NF("height", "Height (cm)", "身高（cm）", 175, 50, 300, 0.1), NF("waist", "Waist circumference (cm)", "腰围（cm）", 85, 30, 300, 0.1), NF("neck", "Neck circumference (cm)", "颈围（cm）", 38, 20, 200, 0.1), NF("hip", "Hip circumference (cm, women)", "臀围（cm，女性）", 95, 30, 300, 0.1)], [["Estimated body fat", "估算体脂率", "if(sex==1,495/(1.0324-0.19077*log(waist-neck)+0.15456*log(height))-450,495/(1.29579-0.35004*log(waist+hip-neck)+0.22100*log(height))-450)", "%"]], [{ expr: "waist > neck", en: "Waist must be larger than neck", zh: "腰围必须大于颈围" }]],
  ["ideal-weight-calculator", "Ideal body weight calculator", "理想体重计算器", [NF("height", "Height (cm)", "身高（cm）", 175, 120, 250, 0.1), SF("sex", "Formula sex", "公式性别", "1", [["1", "Male", "男性"], ["0", "Female", "女性"]])], [["Devine ideal weight", "Devine 理想体重", "if(sex==1,50+2.3*(height/2.54-60),45.5+2.3*(height/2.54-60))", "kg"]]],
  ["water-intake-calculator", "Daily water intake estimator", "每日饮水估算器", [NF("weight", "Weight (kg)", "体重（kg）", 70, 1, 500, 0.1), NF("exercise", "Exercise (minutes)", "运动时长（分钟）", 30, 0, 600)], [["Estimated water", "估算饮水量", "weight*0.033+exercise/30*0.35", "L"], ["Cups (250 mL)", "杯数（250 毫升）", "(weight*0.033+exercise/30*0.35)/0.25"]]],
  ["maximum-heart-rate-calculator", "Maximum heart rate estimator", "最大心率估算器", [NF("age", "Age", "年龄", 30, 1, 120)], [["220 minus age", "220 减年龄", "220-age", "bpm"], ["Tanaka formula", "Tanaka 公式", "208-0.7*age", "bpm"]]],
  ["heart-rate-zones-calculator", "Heart rate zone calculator", "心率区间计算器", [NF("age", "Age", "年龄", 30, 1, 120), NF("resting", "Resting heart rate", "静息心率", 60, 20, 150)], [["Zone 2 lower", "2 区下限", "(208-0.7*age)*0.6", "bpm"], ["Zone 2 upper", "2 区上限", "(208-0.7*age)*0.7", "bpm"], ["Zone 3 lower", "3 区下限", "(208-0.7*age)*0.7", "bpm"], ["Zone 3 upper", "3 区上限", "(208-0.7*age)*0.8", "bpm"], ["Zone 4 lower", "4 区下限", "(208-0.7*age)*0.8", "bpm"], ["Zone 4 upper", "4 区上限", "(208-0.7*age)*0.9", "bpm"]]],
  ["calorie-deficit-calculator", "Calorie deficit calculator", "热量缺口计算器", [NF("tdee", "TDEE", "每日总消耗", 2200, 500, 20000, 1), NF("deficit", "Daily deficit", "每日缺口", 500, 0, 5000, 1)], [["Target intake", "目标摄入", "max(0,tdee-deficit)", "kcal/day"], ["Estimated weekly loss", "预计每周减重", "deficit*7/7700", "kg/week"]]],
  ["pace-calculator", "Running pace calculator", "配速计算器", [NF("distance", "Distance (km)", "距离（km）", 5, 0.01, 10000, 0.01), NF("minutes", "Total time (minutes)", "总时间（分钟）", 30, 0.1, 100000, 0.1)], [["Pace", "配速", "minutes/distance", "min/km"], ["Speed", "速度", "distance/(minutes/60)", "km/h"]]],
  ["macro-split-calculator", "Macro split calculator", "宏量营养素分配器", [NF("calories", "Daily calories", "每日热量", 2200, 0, 100000, 1), NF("proteinPercent", "Protein (%)", "蛋白质（%）", 25, 0, 100, 0.1), NF("carbPercent", "Carbohydrate (%)", "碳水（%）", 45, 0, 100, 0.1), NF("fatPercent", "Fat (%)", "脂肪（%）", 30, 0, 100, 0.1)], [["Protein grams", "蛋白质克数", "calories*proteinPercent/100/4", "g"], ["Carbohydrate grams", "碳水克数", "calories*carbPercent/100/4", "g"], ["Fat grams", "脂肪克数", "calories*fatPercent/100/9", "g"]], [{ expr: "proteinPercent+carbPercent+fatPercent == 100", en: "Macro percentages must add up to 100%", zh: "宏量营养素比例之和必须为 100%" }]],
  ["waist-to-height-ratio", "Waist-to-height ratio", "腰高比计算器", [NF("waist", "Waist circumference", "腰围", 80, 1, 500, 0.1), NF("height", "Height", "身高", 175, 1, 500, 0.1)], [["Waist-to-height ratio", "腰高比", "waist/height"], ["Ratio percent", "腰高比百分比", "waist/height*100", "%"]]]
];
for (const [id, en, zh, fields, outputs, validations = []] of healthFormulas) {
  formula({
    category: "health",
    pluginId: id,
    en,
    zh,
    descEn: `Calculate ${en.toLowerCase()} locally for general educational use.`,
    descZh: `在浏览器本地完成${zh}，结果仅供一般健康教育参考。`,
    fields,
    outputs: outputs.map(([oEn, oZh, expr, suffix]) => ({ en: oEn, zh: oZh, expr, suffix })),
    validations
  });
}
add({
  category: "health",
  pluginId: "pregnancy-due-date-calculator",
  en: "Pregnancy due date calculator",
  zh: "预产期计算器",
  descEn: "Estimate a due date as 280 days after the first day of the last period.",
  descZh: "从末次月经第一天起加 280 天估算预产期。",
  engine: "date",
  config: { operation: "date-add" },
  fields: [DF("start", "First day of last period", "末次月经第一天", "2026-12-01"), NF("amount", "Days to add", "增加天数", 280, 1, 500), SF("unit", "Unit", "单位", "days", [["days", "Days", "天"]])]
});
add({
  category: "health",
  pluginId: "ovulation-window-estimator",
  en: "Ovulation window estimator",
  zh: "排卵窗口估算器",
  descEn: "Estimate an approximate ovulation date using the standard 14-day reference.",
  descZh: "按常见 14 天参考估算排卵日期，仅作周期记录辅助。",
  engine: "date",
  config: { operation: "date-add" },
  fields: [DF("start", "First day of last period", "末次月经第一天", "2026-12-01"), NF("amount", "Days to add", "增加天数", 14, 1, 60), SF("unit", "Unit", "单位", "days", [["days", "Days", "天"]])]
});

// Life: practical home, food, energy, and lifestyle calculators plus references.
const lifeFormulas = [
  ["fuel-cost-calculator", "Fuel cost calculator", "燃油费用计算器", [NF("distance", "Trip distance (km)", "行程距离（km）", 500, 0, 1e7, 0.1), NF("efficiency", "Consumption (L/100km)", "百公里油耗（L）", 7.5, 0.1, 200, 0.1), NF("price", "Fuel price per liter", "每升油价", 1.7, 0, 10000, 0.01)], [["Fuel needed", "所需油量", "distance/100*efficiency", "L"], ["Trip fuel cost", "燃油费用", "distance/100*efficiency*price"]]],
  ["commute-cost-calculator", "Commute cost calculator", "通勤成本计算器", [NF("distance", "One-way distance (km)", "单程距离（km）", 15, 0, 10000, 0.1), NF("days", "Commute days", "通勤天数", 22, 0, 366), NF("efficiency", "Consumption (L/100km)", "百公里油耗", 7.5, 0.1, 200, 0.1), NF("price", "Fuel price per liter", "每升油价", 1.7, 0, 10000, 0.01)], [["Monthly distance", "月里程", "distance*2*days", "km"], ["Monthly fuel cost", "月燃油费", "distance*2*days/100*efficiency*price"]]],
  ["electricity-cost-calculator", "Appliance electricity cost", "电器电费计算器", [NF("watts", "Power (watts)", "功率（瓦）", 1200, 0, 1000000, 1), NF("hours", "Hours per day", "每天小时", 4, 0, 24, 0.1), NF("days", "Days", "天数", 30, 0, 366), NF("rate", "Price per kWh", "每千瓦时电价", 0.16, 0, 10000, 0.001)], [["Energy used", "用电量", "watts*hours*days/1000", "kWh"], ["Electricity cost", "电费", "watts*hours*days/1000*rate"]]],
  ["recipe-scaling-calculator", "Recipe scaling calculator", "食谱份量缩放器", [NF("original", "Original servings", "原始份数", 4, 0.1, 10000, 0.1), NF("target", "Target servings", "目标份数", 6, 0.1, 10000, 0.1), NF("amount", "Original ingredient amount", "原食材用量", 200, 0, 1000000, 0.01)], [["Ingredient multiplier", "缩放倍数", "target/original"], ["Scaled amount", "缩放后用量", "amount*target/original"]]],
  ["party-drink-calculator", "Party drink quantity calculator", "聚会饮品数量计算器", [NF("guests", "Guests", "宾客数", 20, 0, 10000), NF("drinks", "Drinks per guest", "每人杯数", 3, 0, 100), NF("glassMl", "Serving size (mL)", "每杯容量（mL）", 250, 1, 5000)], [["Total servings", "总杯数", "guests*drinks"], ["Total volume", "总体积", "guests*drinks*glassMl/1000", "L"]]],
  ["paint-coverage-calculator", "Paint coverage calculator", "涂料用量计算器", [NF("area", "Area to paint (m²)", "涂刷面积（m²）", 45, 0, 1e7, 0.1), NF("coats", "Coats", "涂层数", 2, 1, 20), NF("coverage", "Coverage per liter (m²)", "每升覆盖率（m²）", 10, 0.1, 1000, 0.1)], [["Paint required", "所需涂料", "area*coats/coverage", "L"], ["Approx. 5L cans", "约需 5 升装", "area*coats/coverage/5"]]],
  ["room-area-calculator", "Room area calculator", "房间面积计算器", [NF("length", "Length", "长度", 4.5, 0, 1e5, 0.01), NF("width", "Width", "宽度", 3.6, 0, 1e5, 0.01), NF("height", "Height", "高度", 2.8, 0, 1e5, 0.01)], [["Floor area", "地面面积", "length*width"], ["Wall area", "墙面面积", "2*(length+width)*height"], ["Ceiling area", "天花板面积", "length*width"], ["Room volume", "房间体积", "length*width*height"]]],
  ["tile-count-calculator", "Tile quantity calculator", "瓷砖数量计算器", [NF("area", "Area (m²)", "面积（m²）", 12, 0, 1e7, 0.01), NF("tileWidth", "Tile width (cm)", "瓷砖宽（cm）", 60, 0.1, 500, 0.1), NF("tileHeight", "Tile height (cm)", "瓷砖高（cm）", 60, 0.1, 500, 0.1), NF("waste", "Waste allowance (%)", "损耗率（%）", 10, 0, 100, 0.1)], [["Tiles without waste", "不计损耗瓷片数", "area/((tileWidth/100)*(tileHeight/100))"], ["Tiles to buy", "建议购买数量", "area/((tileWidth/100)*(tileHeight/100))*(1+waste/100)"]]],
  ["wallpaper-rolls-calculator", "Wallpaper roll calculator", "壁纸卷数计算器", [NF("wallArea", "Wall area (m²)", "墙面面积（m²）", 40, 0, 1e7, 0.1), NF("rollWidth", "Roll width (m)", "卷宽（m）", 0.53, 0.01, 10, 0.01), NF("rollLength", "Roll length (m)", "卷长（m）", 10, 0.1, 100, 0.1), NF("waste", "Waste (%)", "损耗（%）", 10, 0, 100, 0.1)], [["Usable area per roll", "每卷可用面积", "rollWidth*rollLength*(1-waste/100)"], ["Rolls needed", "所需卷数", "wallArea/(rollWidth*rollLength*(1-waste/100))"]]],
  ["concrete-volume-calculator", "Concrete volume calculator", "混凝土体积计算器", [NF("length", "Length (m)", "长度（m）", 3, 0, 1e5, 0.01), NF("width", "Width (m)", "宽度（m）", 2, 0, 1e5, 0.01), NF("thickness", "Thickness (cm)", "厚度（cm）", 10, 0.1, 1000, 0.1)], [["Concrete volume", "混凝土体积", "length*width*thickness/100", "m³"], ["Approx. 40 kg bags", "约需 40kg 袋数", "length*width*thickness/100/0.025"]]],
  ["pet-age-calculator", "Pet age calculator", "宠物年龄换算法", [NF("petAge", "Pet age (years)", "宠物体龄（年）", 5, 0, 50, 0.1), SF("size", "Adult size", "成年体型", "medium", [["small", "Small", "小型"], ["medium", "Medium", "中型"], ["large", "Large", "大型"]])], [["Human age equivalent", "人类年龄等值", "if(size=='small',0,0)+if(size==0,0,0)+petAge*if(size==0,0,0)+16+petAge*if(size==0,0,0)", "years"]]],
  ["moving-box-estimator", "Moving box estimator", "搬家纸箱估算器", [NF("rooms", "Rooms", "房间数", 3, 0, 100), NF("boxesPerRoom", "Boxes per room", "每房间纸箱", 6, 0, 100), NF("kitchenExtra", "Kitchen extra boxes", "厨房额外纸箱", 4, 0, 100)], [["Estimated boxes", "预计纸箱数", "rooms*boxesPerRoom+kitchenExtra"]]],
  ["gift-budget-splitter", "Gift budget splitter", "礼物预算分配器", [NF("budget", "Total budget", "总预算", 300, 0, 1e9, 0.01), NF("people", "Gift recipients", "收礼人数", 5, 1, 1000), NF("reserve", "Reserve (%)", "预留比例（%）", 10, 0, 100, 0.1)], [["Reserve amount", "预留金额", "budget*reserve/100"], ["Per person", "每人预算", "budget*(1-reserve/100)/people"]]],
  ["food-quantity-estimator", "Party food quantity estimator", "聚会食物数量估算器", [NF("guests", "Guests", "宾客数", 20, 0, 10000), NF("servings", "Servings per guest", "每人份数", 2, 0, 100, 0.1), NF("purchaseExtra", "Purchase buffer (%)", "采购余量（%）", 15, 0, 100, 0.1)], [["Required servings", "所需份数", "guests*servings"], ["Recommended servings", "建议准备份数", "guests*servings*(1+purchaseExtra/100)"]]]
];
for (const [id, en, zh, fields, outputs] of lifeFormulas) {
  formula({
    category: "life",
    pluginId: id,
    en,
    zh,
    descEn: `Calculate ${en.toLowerCase()} locally.`,
    descZh: `在浏览器本地完成${zh}。`,
    fields,
    outputs: outputs.map(([oEn, oZh, expr, suffix]) => ({ en: oEn, zh: oZh, expr, suffix }))
  });
}
// Pet age uses a simple size-aware reference table instead of unreliable string formulas.
tools.splice(tools.findIndex((item) => item.pluginId === "pet-age-calculator"), 1);
formula({
  category: "life",
  pluginId: "pet-age-calculator",
  en: "Pet age calculator",
  zh: "宠物年龄换算法",
  descEn: "Estimate a dog's human-age equivalent from age and adult size.",
  descZh: "根据狗狗年龄和成年体型估算人类年龄等值。",
  fields: [NF("age", "Dog age (years)", "狗狗年龄（年）", 5, 0, 30, 0.1), SF("size", "Adult size", "成年体型", "1", [["0", "Small", "小型"], ["1", "Medium", "中型"], ["2", "Large", "大型"]])],
  outputs: [
    { en: "Human age equivalent", zh: "人类年龄等值", expr: "if(size==0,16+age*4,if(size==1,16+age*5,16+age*6))", suffix: "years" }
  ]
});
reference({
  category: "life", pluginId: "clothing-size-guide", en: "Clothing size guide", zh: "服装尺码参考", descEn: "Search common adult clothing size references.", descZh: "离线搜索常见成人服装尺码参考。",
  headers: [["Size", "尺码"], ["EU", "EU"], ["US", "US"], ["Chest / waist note", "胸围/腰围提示"]],
  rows: [["XS", "44-46", "32-34", "Approx. 82-86 cm chest"], ["S", "46-48", "34-36", "Approx. 86-92 cm chest"], ["M", "48-50", "36-38", "Approx. 92-98 cm chest"], ["L", "50-52", "38-40", "Approx. 98-104 cm chest"], ["XL", "52-54", "40-42", "Approx. 104-110 cm chest"], ["XXL", "54-56", "42-44", "Approx. 110-116 cm chest"]]
});
reference({
  category: "life", pluginId: "shoe-size-guide", en: "Shoe size guide", zh: "鞋码参考表", descEn: "Search approximate EU, US, and UK shoe size conversions.", descZh: "离线搜索常见 EU、US 与 UK 鞋码换算参考。",
  headers: [["EU", "EU"], ["US men", "US 男"], ["US women", "US 女"], ["Foot length (cm)", "脚长（cm）"]],
  rows: [["36", "4.5", "6", "22.5"], ["37", "5", "6.5", "23"], ["38", "5.5", "7", "24"], ["39", "6.5", "8", "24.5"], ["40", "7", "8.5", "25"], ["41", "8", "9.5", "26"], ["42", "8.5", "10", "26.5"], ["43", "9.5", "11", "27.5"], ["44", "10", "12", "28"], ["45", "11", "12.5", "29"]]
});
reference({
  category: "life", pluginId: "stain-removal-guide", en: "Stain removal guide", zh: "污渍处理参考", descEn: "Search common household stain removal guidance.", descZh: "离线搜索常见家庭污渍处理建议。",
  headers: [["Stain", "污渍"], ["First response", "初步处理"], ["Avoid", "避免"]],
  rows: [["Coffee", "Blot, rinse with cool water, apply mild detergent", "Do not rub"], ["Oil", "Blot, apply dish soap, wash in warmest safe water", "Do not use hot water first"], ["Ink", "Blot, test alcohol on a hidden area, rinse", "Do not spread ink"], ["Blood", "Rinse with cold water and enzyme detergent", "Do not use hot water"], ["Red wine", "Blot, rinse, apply oxygen bleach where safe", "Do not rub"], ["Grass", "Apply alcohol or enzyme detergent, then rinse", "Do not bleach colored fabric"]]
});
reference({
  category: "life", pluginId: "laundry-care-guide", en: "Laundry care symbols", zh: "衣物洗护符号参考", descEn: "Search common garment care label symbols.", descZh: "离线搜索常见衣物洗护标签符号。",
  headers: [["Symbol", "符号"], ["Meaning", "含义"]],
  rows: [["Washtub with 30", "Machine wash at or below 30°C"], ["Crossed washtub", "Do not wash"], ["Triangle", "Bleaching permitted"], ["Crossed triangle", "Do not bleach"], ["Square with circle", "Tumble dry"], ["Square with line", "Dry flat or line dry"], ["Iron with one dot", "Low heat iron"], ["Circle with P", "Professional dry clean"], ["Crossed circle", "Do not dry clean"]]
});
reference({
  category: "life", pluginId: "spice-substitution-guide", en: "Spice substitution guide", zh: "香料替代参考", descEn: "Search common kitchen spice substitutions.", descZh: "离线搜索常见厨房香料替代方案。",
  headers: [["Missing spice", "缺少香料"], ["Substitute", "替代方案"], ["Ratio", "比例"]],
  rows: [["Cumin", "Ground coriander plus chili", "1:1 with a pinch of chili"], ["Cinnamon", "Nutmeg or allspice", "Use half as much"], ["Oregano", "Thyme or marjoram", "1:1"], ["Paprika", "Sweet pepper plus cayenne", "4:1 for mild heat"], ["Fresh ginger", "Ground ginger", "1/4 teaspoon per tablespoon fresh"], ["Vanilla extract", "Vanilla paste", "1:1"], ["Soy sauce", "Tamari", "1:1"], ["Buttermilk", "Milk plus lemon juice", "1 tablespoon lemon per cup milk"]]
});
reference({
  category: "life", pluginId: "plant-watering-guide", en: "Plant watering guide", zh: "植物浇水参考", descEn: "Search approximate watering guidance by plant type.", descZh: "按植物类型离线搜索常见浇水参考。",
  headers: [["Plant type", "植物类型"], ["Typical interval", "常见间隔"], ["Check", "检查方法"]],
  rows: [["Succulents", "10-21 days", "Soak when soil is completely dry"], ["Cacti", "14-28 days", "Dry soil and bright light"], ["Snake plant", "14-21 days", "Dry top half of soil"], ["Pothos", "7-10 days", "Top 2-3 cm is dry"], ["Peace lily", "5-8 days", "Drooping before dry extremes"], ["Herbs", "2-4 days", "Keep soil lightly moist"], ["Ferns", "2-4 days", "Moist but not soggy"], ["Fiddle-leaf fig", "7-10 days", "Water when top 3-5 cm is dry"]]
});

// Education: formulas and compact learning references.
const educationFormulas = [
  ["gpa-calculator", "Four-course GPA calculator", "四门课程 GPA 计算器", [NF("c1", "Credits 1", "学分 1", 3, 0, 30), NF("g1", "Grade point 1", "绩点 1", 4, 0, 5, 0.01), NF("c2", "Credits 2", "学分 2", 4, 0, 30), NF("g2", "Grade point 2", "绩点 2", 3.7, 0, 5, 0.01), NF("c3", "Credits 3", "学分 3", 3, 0, 30), NF("g3", "Grade point 3", "绩点 3", 3.3, 0, 5, 0.01), NF("c4", "Credits 4", "学分 4", 2, 0, 30), NF("g4", "Grade point 4", "绩点 4", 4, 0, 5, 0.01)], [["Weighted GPA", "加权 GPA", "(c1*g1+c2*g2+c3*g3+c4*g4)/(c1+c2+c3+c4)"], ["Total credits", "总学分", "c1+c2+c3+c4"]], [{ expr: "c1+c2+c3+c4 > 0", en: "Total credits must be positive", zh: "总学分必须大于 0" }]],
  ["weighted-grade-calculator", "Weighted grade calculator", "加权成绩计算器", [NF("s1", "Score 1", "成绩 1", 88, 0, 100, 0.1), NF("w1", "Weight 1 (%)", "权重 1（%）", 40, 0, 100, 0.1), NF("s2", "Score 2", "成绩 2", 94, 0, 100, 0.1), NF("w2", "Weight 2 (%)", "权重 2（%）", 60, 0, 100, 0.1)], [["Weighted grade", "加权成绩", "(s1*w1+s2*w2)/(w1+w2)"], ["Total weight", "总权重", "w1+w2"]], [{ expr: "w1+w2 > 0", en: "Total weight must be positive", zh: "总权重必须大于 0" }]],
  ["final-grade-needed", "Final grade needed calculator", "所需期末成绩计算器", [NF("current", "Current grade", "当前成绩", 84, 0, 100, 0.1), NF("currentWeight", "Current weight (%)", "当前权重（%）", 70, 0, 100, 0.1), NF("target", "Target final grade", "目标总评", 90, 0, 100, 0.1)], [["Needed final exam score", "期末所需成绩", "(target-current*currentWeight/100)/(1-currentWeight/100)"]], [{ expr: "currentWeight < 100", en: "Current weight must be below 100%", zh: "当前权重必须低于 100%" }]],
  ["reading-speed-calculator", "Reading speed calculator", "阅读速度计算器", [NF("words", "Words read", "阅读词数", 600, 0, 1e9), NF("seconds", "Time (seconds)", "用时（秒）", 150, 0.01, 1e9, 0.1)], [["Words per minute", "每分钟词数", "words/(seconds/60)"], ["Words per second", "每秒词数", "words/seconds"]]],
  ["study-time-planner", "Study time planner", "学习时间规划器", [NF("topics", "Topics", "主题数", 6, 0, 1000), NF("minutes", "Minutes per topic", "每主题分钟", 35, 0, 10000), NF("review", "Review buffer (%)", "复习缓冲（%）", 20, 0, 500)], [["Core study minutes", "核心学习分钟", "topics*minutes"], ["Total planned minutes", "总规划分钟", "topics*minutes*(1+review/100)"], ["Total hours", "总小时", "topics*minutes*(1+review/100)/60"]]],
  ["test-score-percentage", "Test score percentage", "考试得分百分比", [NF("correct", "Correct answers", "正确题数", 42, 0, 1e9), NF("total", "Total questions", "总题数", 50, 0.01, 1e9)], [["Percentage", "百分比", "correct/total*100", "%"], ["Incorrect", "错误题数", "max(0,total-correct)"]], [{ expr: "total > 0", en: "Total questions must be positive", zh: "总题数必须大于 0" }]],
  ["score-improvement-calculator", "Score improvement calculator", "成绩提升计算器", [NF("previous", "Previous score", "上次成绩", 72, 0, 1e9, 0.1), NF("current", "Current score", "本次成绩", 84, 0, 1e9, 0.1)], [["Point change", "分数变化", "current-previous"], ["Percent improvement", "提升百分比", "if(previous==0,0,(current-previous)/previous*100)", "%"]]],
  ["fraction-decimal-converter", "Fraction to decimal calculator", "分数小数转换器", [NF("numerator", "Numerator", "分子", 3, -1e12, 1e12, "any"), NF("denominator", "Denominator", "分母", 8, -1e12, 1e12, "any")], [["Decimal", "小数", "numerator/denominator"], ["Percent", "百分比", "numerator/denominator*100", "%"]], [{ expr: "denominator != 0", en: "Denominator must not be zero", zh: "分母不能为 0" }]]
];
for (const [id, en, zh, fields, outputs, validations = []] of educationFormulas) {
  formula({
    category: "education",
    pluginId: id,
    en,
    zh,
    descEn: `Calculate ${en.toLowerCase()} locally for study and teaching.`,
    descZh: `在浏览器本地完成${zh}，适合学习与教学参考。`,
    fields,
    outputs: outputs.map(([oEn, oZh, expr, suffix]) => ({ en: oEn, zh: oZh, expr, suffix })),
    validations
  });
}
reference({
  category: "education", pluginId: "multiplication-table-reference", en: "Multiplication table reference", zh: "乘法表参考", descEn: "Search a 12×12 multiplication table offline.", descZh: "离线搜索 12×12 乘法表。",
  headers: [["Expression", "算式"], ["Product", "结果"]],
  rows: Array.from({ length: 12 }, (_, row) => Array.from({ length: 12 }, (_, col) => [`${row + 1} × ${col + 1}`, String((row + 1) * (col + 1))])).flat()
});
reference({
  category: "education", pluginId: "periodic-table-common-elements", en: "Common periodic table reference", zh: "常见元素周期表参考", descEn: "Search common chemical elements, symbols, and atomic numbers.", descZh: "离线搜索常见化学元素、符号和原子序数。",
  headers: [["Atomic number", "原子序数"], ["Symbol", "符号"], ["Element", "元素"], ["Category", "类别"]],
  rows: [["1", "H", "Hydrogen", "Nonmetal"], ["2", "He", "Helium", "Noble gas"], ["3", "Li", "Lithium", "Alkali metal"], ["6", "C", "Carbon", "Nonmetal"], ["7", "N", "Nitrogen", "Nonmetal"], ["8", "O", "Oxygen", "Nonmetal"], ["10", "Ne", "Neon", "Noble gas"], ["11", "Na", "Sodium", "Alkali metal"], ["12", "Mg", "Magnesium", "Alkaline earth"], ["13", "Al", "Aluminium", "Post-transition"], ["14", "Si", "Silicon", "Metalloid"], ["15", "P", "Phosphorus", "Nonmetal"], ["16", "S", "Sulfur", "Nonmetal"], ["17", "Cl", "Chlorine", "Halogen"], ["18", "Ar", "Argon", "Noble gas"], ["19", "K", "Potassium", "Alkali metal"], ["20", "Ca", "Calcium", "Alkaline earth"], ["26", "Fe", "Iron", "Transition metal"], ["29", "Cu", "Copper", "Transition metal"], ["30", "Zn", "Zinc", "Transition metal"], ["47", "Ag", "Silver", "Transition metal"], ["79", "Au", "Gold", "Transition metal"], ["80", "Hg", "Mercury", "Transition metal"], ["82", "Pb", "Lead", "Post-transition"], ["92", "U", "Uranium", "Actinide"]]
});
reference({
  category: "education", pluginId: "metric-prefix-reference", en: "Metric prefix reference", zh: "公制词头参考", descEn: "Search SI decimal prefixes and multipliers.", descZh: "离线搜索 SI 十进制词头及倍率。",
  headers: [["Prefix", "词头"], ["Symbol", "符号"], ["Multiplier", "倍率"]],
  rows: [["tera", "T", "10¹²"], ["giga", "G", "10⁹"], ["mega", "M", "10⁶"], ["kilo", "k", "10³"], ["hecto", "h", "10²"], ["deca", "da", "10¹"], ["deci", "d", "10⁻¹"], ["centi", "c", "10⁻²"], ["milli", "m", "10⁻³"], ["micro", "µ", "10⁻⁶"], ["nano", "n", "10⁻⁹"], ["pico", "p", "10⁻¹²"], ["femto", "f", "10⁻¹⁵"]]
});
reference({
  category: "education", pluginId: "ascii-character-reference", en: "ASCII character reference", zh: "ASCII 字符参考表", descEn: "Search printable ASCII codes and control abbreviations.", descZh: "离线搜索可打印 ASCII 编码及控制字符缩写。",
  headers: [["Decimal", "十进制"], ["Hex", "十六进制"], ["Character", "字符"]],
  rows: Array.from({ length: 95 }, (_, index) => index + 32).map((code) => [String(code), code.toString(16).toUpperCase().padStart(2, "0"), code === 32 ? "SPACE" : String.fromCharCode(code)])
});
reference({
  category: "education", pluginId: "si-unit-symbol-reference", en: "SI unit symbol reference", zh: "SI 单位符号参考", descEn: "Search common SI quantities and symbols.", descZh: "离线搜索常见 SI 量和单位符号。",
  headers: [["Quantity", "物理量"], ["Unit", "单位"], ["Symbol", "符号"]],
  rows: [["Length", "meter", "m"], ["Mass", "kilogram", "kg"], ["Time", "second", "s"], ["Electric current", "ampere", "A"], ["Temperature", "kelvin", "K"], ["Amount", "mole", "mol"], ["Luminous intensity", "candela", "cd"], ["Frequency", "hertz", "Hz"], ["Force", "newton", "N"], ["Energy", "joule", "J"], ["Power", "watt", "W"], ["Pressure", "pascal", "Pa"], ["Electric charge", "coulomb", "C"], ["Voltage", "volt", "V"], ["Resistance", "ohm", "Ω"]]
});
reference({
  category: "education", pluginId: "punctuation-name-reference", en: "Punctuation name reference", zh: "标点符号英文名称参考", descEn: "Search common English punctuation names and symbols.", descZh: "离线搜索常见标点符号的英文名称。",
  headers: [["Symbol", "符号"], ["Name", "名称"], ["Typical use", "常见用途"]],
  rows: [[".", "Period / full stop", "End a sentence or decimal"], [",", "Comma", "Separate list items"], ["?", "Question mark", "Mark a question"], ["!", "Exclamation mark", "Mark emphasis"], [":", "Colon", "Introduce a list or explanation"], [";", "Semicolon", "Join related clauses"], ["()", "Parentheses", "Add a parenthetical phrase"], ["[]", "Square brackets", "Add clarification or arrays"], ["{}", "Braces", "Group code or sets"], ["—", "Em dash", "Set off a strong aside"], ["…", "Ellipsis", "Indicate omission"], ["/", "Slash", "Separate alternatives or paths"]]
});

// Fun: local random decisions and games that intentionally regenerate on demand.
const funTools = [
  ["dice-roller-fun", "Fun dice roller", "趣味骰子", "dice", [NF("count", "Dice", "骰子数", 2, 1, 10), NF("sides", "Sides", "面数", 6, 2, 100)]],
  ["coin-flip-fun", "Coin flipper", "硬币正反面", "coin", []],
  ["lucky-number-picker", "Lucky number picker", "幸运号码选择器", "lottery", [NF("min", "Minimum", "最小值", 1, -1e6, 1e6), NF("max", "Maximum", "最大值", 49, -1e6, 1e6), NF("count", "Numbers", "数量", 6, 1, 50)]],
  ["random-name-picker", "Random name picker", "随机姓名选择器", "random-choice", [AF("input", "Names", "姓名列表", "Alex\nSam\nTaylor\nJordan\nCasey")]],
  ["fun-list-shuffler", "Fun list shuffler", "趣味列表打乱器", "shuffle", [AF("input", "Items", "项目", "first\nsecond\nthird\nfourth"), TF("separator", "Separator", "分隔符", "\n")]],
  ["magic-eight-ball", "Magic 8-ball", "神奇八号球", "random-choice", [AF("input", "Answers", "答案", "Yes\nNo\nMaybe\nAsk again later\nDefinitely\nVery unlikely")]],
  ["rock-paper-scissors", "Rock paper scissors picker", "石头剪刀布", "random-choice", [AF("input", "Moves", "手势", "Rock\nPaper\nScissors")]],
  ["truth-or-dare-picker", "Truth or dare picker", "真心话大冒险", "random-choice", [AF("input", "Choices", "选项", "Truth\nDare")]],
  ["dinner-decider", "Dinner decider", "晚餐选择器", "random-choice", [AF("input", "Dinner options", "晚餐选项", "Pasta\nRice bowl\nSoup\nSalad\nTacos\nCurry")]],
  ["movie-night-picker", "Movie night picker", "电影之夜选择器", "random-choice", [AF("input", "Movie categories", "电影类型", "Comedy\nDrama\nScience fiction\nAnimation\nDocumentary\nMystery")]],
  ["game-picker-fun", "Game picker", "游戏选择器", "random-choice", [AF("input", "Games", "游戏", "Board game\nCard game\nPuzzle\nStrategy\nParty game")]],
  ["yes-no-oracle", "Yes or no oracle", "是否决策器", "random-choice", [AF("input", "Answers", "答案", "Yes\nNo\nNot yet\nGo for it")]],
  ["lucky-number-generator", "Lucky number generator", "幸运数字生成器", "random-integer", [NF("min", "Minimum", "最小值", 1, -1e12, 1e12), NF("max", "Maximum", "最大值", 100, -1e12, 1e12)]],
  ["random-birthday-generator", "Random birthday generator", "随机生日生成器", "random-date", [TF("start", "Start date", "开始日期", "1970-01-01"), TF("end", "End date", "结束日期", "2010-12-31")]],
  ["random-color-hex-generator", "Random hex color generator", "随机十六进制颜色生成器", "random-string", [NF("length", "Hex digits", "十六进制位数", 6, 3, 8), TF("alphabet", "Hex alphabet", "十六进制字符集", "0123456789abcdef")]]
];
for (const [id, en, zh, operation, fields] of funTools) {
  add({
    category: "fun",
    pluginId: id,
    en,
    zh,
    descEn: `Use a browser-local ${en.toLowerCase()} with no tracking or network calls.`,
    descZh: `使用本地${zh}，不追踪、不联网。`,
    engine: "generator",
    config: { operation },
    fields
  });
}

const extraDevReferences = [
  ["jq-command-reference", "jq command reference", "jq 命令速查", [["Filter", "过滤器"], ["Purpose", "用途"]], [
    [".", "Identity filter"], [".name", "Read an object field"], [".[0]", "Read an array item"], [".[] ", "Iterate array values"],
    ["select(.active)", "Keep matching objects"], ["map(.id)", "Transform every item"], ["group_by(.team)", "Group items by key"],
    ["reduce .[] as $x (0; . + $x)", "Fold values into a total"], ["keys", "Object keys or array indexes"], ["to_entries", "Convert objects to key/value pairs"]
  ]],
  ["ssh-command-reference", "SSH command reference", "SSH 命令速查", [["Command", "命令"], ["Purpose", "用途"]], [
    ["ssh user@host", "Open a remote shell"], ["ssh -p 2222 user@host", "Use a custom port"], ["ssh -i key.pem user@host", "Specify an identity file"],
    ["ssh -L 8080:localhost:80 host", "Create a local port forward"], ["ssh -R 9000:localhost:3000 host", "Create a remote port forward"],
    ["ssh -D 1080 host", "Create a SOCKS proxy"], ["ssh-keygen -t ed25519", "Generate an Ed25519 key"], ["ssh -o BatchMode=yes host", "Disable password prompts"]
  ]],
  ["curl-option-reference", "curl option reference", "curl 参数速查", [["Option", "参数"], ["Purpose", "用途"]], [
    ["-X POST", "Set the HTTP method"], ["-H 'Name: value'", "Add a request header"], ["-d 'key=value'", "Send a request body"], ["-F 'file=@path'", "Upload multipart data"],
    ["-o output.bin", "Write response to a file"], ["-L", "Follow redirects"], ["-i", "Include response headers"], ["-sS", "Quiet progress but show errors"], ["--fail", "Return an error on HTTP failure"]
  ]],
  ["gitignore-pattern-reference", "Gitignore pattern reference", "Gitignore 模式速查", [["Pattern", "模式"], ["Meaning", "含义"]], [
    ["node_modules/", "Ignore a directory anywhere"], ["/dist", "Ignore dist only at repository root"], ["*.log", "Ignore matching files"], ["!important.log", "Re-include a file"],
    ["build/**", "Ignore everything below build"], ["**/tmp", "Ignore tmp directories at any depth"], ["docs/*.pdf", "Ignore PDFs directly below docs"]
  ]],
  ["semantic-html-reference", "Semantic HTML reference", "语义化 HTML 速查", [["Element", "元素"], ["Use", "用途"]], [
    ["header", "Introductory content"], ["nav", "Major navigation links"], ["main", "Primary page content"], ["section", "Thematic section with a heading"],
    ["article", "Self-contained content"], ["aside", "Complementary content"], ["figure / figcaption", "Media with a caption"], ["details / summary", "Disclosure widget"],
    ["dialog", "Modal or non-modal dialog"], ["time", "Machine-readable date or time"]
  ]],
  ["web-performance-reference", "Web performance reference", "Web 性能指标速查", [["Metric", "指标"], ["Meaning", "含义"], ["Good target", "良好目标"]], [
    ["LCP", "Largest Contentful Paint", "≤ 2.5 s"], ["INP", "Interaction to Next Paint", "≤ 200 ms"], ["CLS", "Cumulative Layout Shift", "≤ 0.1"],
    ["TTFB", "Time to First Byte", "≤ 800 ms"], ["TBT", "Total Blocking Time", "≤ 200 ms in lab tests"], ["Bundle size", "Transferred JavaScript", "Keep critical path small"]
  ]],
  ["node-cli-option-reference", "Node.js CLI option reference", "Node.js 命令行参数速查", [["Option", "参数"], ["Purpose", "用途"]], [
    ["--check", "Parse a script without executing"], ["--test", "Run the built-in test runner"], ["--watch", "Restart on file changes"], ["--env-file=.env", "Load environment variables"],
    ["--experimental-strip-types", "Run erasable TypeScript (version dependent)"], ["--inspect", "Attach the debugger"], ["-e", "Evaluate inline source"], ["-p", "Print an evaluated expression"]
  ]],
  ["cargo-command-reference", "Cargo command reference", "Cargo 命令速查", [["Command", "命令"], ["Purpose", "用途"]], [
    ["cargo new name", "Create a project"], ["cargo build", "Compile the current package"], ["cargo run", "Build and run"], ["cargo test", "Run tests"],
    ["cargo fmt", "Format Rust source"], ["cargo clippy -- -D warnings", "Run lints and deny warnings"], ["cargo check", "Type-check without code generation"], ["cargo tree", "Show the dependency tree"]
  ]],
  ["go-command-reference", "Go command reference", "Go 命令速查", [["Command", "命令"], ["Purpose", "用途"]], [
    ["go test ./...", "Run all package tests"], ["go test -race ./...", "Run tests with the race detector"], ["go vet ./...", "Run static checks"],
    ["go build ./...", "Build packages"], ["go run .", "Build and run the main package"], ["go mod tidy", "Update module requirements"],
    ["go fmt ./...", "Format packages"], ["go env", "Inspect Go environment"]
  ]],
  ["sql-join-reference", "SQL join reference", "SQL 连接速查", [["Join", "连接"], ["Result", "结果"]], [
    ["INNER JOIN", "Rows matching in both tables"], ["LEFT JOIN", "All left rows plus matches"], ["RIGHT JOIN", "All right rows plus matches"],
    ["FULL OUTER JOIN", "All rows from both sides"], ["CROSS JOIN", "Cartesian product"], ["LATERAL JOIN", "Correlated subquery per row"],
    ["SELF JOIN", "Join a table to itself"]
  ]],
  ["regex-lookaround-reference", "Regex lookaround reference", "正则环视速查", [["Syntax", "语法"], ["Meaning", "含义"]], [
    ["(?=pattern)", "Positive lookahead"], ["(?!pattern)", "Negative lookahead"], ["(?<=pattern)", "Positive lookbehind"],
    ["(?<!pattern)", "Negative lookbehind"], ["(?>pattern)", "Atomic group (flavor dependent)"], ["(?P<name>...)", "Named group (Python)"], ["(?<name>...)", "Named group (JavaScript/.NET)"]
  ]],
  ["git-branch-strategy-reference", "Git branch strategy reference", "Git 分支策略速查", [["Strategy", "策略"], ["Use", "适用场景"]], [
    ["Trunk-based", "Short-lived branches and frequent integration"], ["GitHub Flow", "Small feature branches merged to main"], ["Release branches", "Maintain multiple supported versions"],
    ["Hotfix branch", "Urgent production correction from a release tag"], ["Feature flag", "Integrate code before exposing behavior"]
  ]],
  ["web-security-header-reference", "Web security header reference", "Web 安全响应头速查", [["Header", "响应头"], ["Purpose", "用途"]], [
    ["Content-Security-Policy", "Restrict scripts, styles, frames, and connections"], ["Strict-Transport-Security", "Require HTTPS on future visits"],
    ["X-Content-Type-Options: nosniff", "Prevent MIME sniffing"], ["Referrer-Policy", "Limit referrer leakage"], ["Permissions-Policy", "Restrict browser features"],
    ["Cross-Origin-Opener-Policy", "Isolate browsing context groups"], ["Frame-Ancestors (CSP)", "Control embedding in frames"]
  ]]
];
for (const [id, en, zh, headers, rows] of extraDevReferences) {
  reference({
    category: "development",
    pluginId: id,
    en,
    zh,
    descEn: `Search a compact offline reference for ${en.toLowerCase()}.`,
    descZh: `离线搜索${zh}。`,
    headers,
    rows
  });
}

export { tools };
