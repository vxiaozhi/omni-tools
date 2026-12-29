[English](README.md) | 简体中文

# OmniTools

OmniTools 是一个采用 Vite MPA、React、TypeScript 和 Tailwind CSS 构建的本地优先浏览器工具集合。所有工具计算都在浏览器中完成。Go 服务仅用于目录元数据、身份验证、Star、收藏、SEO 配置和自定义工具审核。

## 本地开发

环境要求：Node.js 22+。

```bash
npm ci
npm run dev
```

前端不启动 Go 后端也可以完整使用。当 `/api/v1/bootstrap` 不可用时，前端会加载生成的 `public/tools.json` 目录，并将 Star、收藏、演示登录态和自定义模板工具保存在 `localStorage` 中。

如需连接 PostgreSQL 和同级的 `omni-tools-server` 代码目录运行完整服务栈：

```bash
docker compose up --build
```

打开 `http://localhost:8088`。在对外暴露服务之前，请将 `.env.example` 复制为 `.env`，并替换开发环境管理员密码。

## 工具架构

每个工具都物理隔离在 `src/tools/<slug>/` 下，并包含：

- `meta.json` — slug、分类、标签、图标、本地化名称/描述/帮助，以及可选 SEO 信息。
- `logic.ts` 和 `logic.test.ts` — 纯浏览器端逻辑及测试。
- `Tool.tsx` — React 界面。
- `messages.json` — 工具独立的英文和中文界面文案。

`scripts/tools.mjs` 会扫描这些目录。Vite 根据扫描结果生成本地目录以及每个工具独立的 HTML/React 入口，因此新增工具无需修改路由或主构建配置。

```bash
npm run build
npm run build:tool -- json-viewer
```

完整构建会在 `dist/tools/<slug>/` 下生成语义化路径。单工具构建会输出自包含的 `dist-single/<slug>/index.html` 和带哈希的资源文件，用于增量发布。

## 核心行为

- 首页搜索、分类筛选、收藏和按 Star 降序排序均基于内存中的工具目录。
- 工具数量超过 500 个时，目录会按每批 24 张卡片渐进挂载；仓库内置的 600 条工具测试用于验证该阈值。
- 工具状态会编码到 `s` 查询参数中；复制和社交分享使用当前 URL。
- `/tools/<slug>` 专用于系统工具；`/u/tools/<uuid>` 专用于用户创建的模板工具。
- 工具页包含返回导航、帮助、Star/收藏控制，以及 X、Telegram、Discord 分享入口。
- 服务端元数据提供 SEO/Open Graph 信息、社区链接和可选的 Umami 配置。

## 验证

```bash
npm run lint
npm test
npm run build
npm run build:tool -- json-viewer
```

可直接启用的 GitHub Actions 工作流位于 `deploy/github-actions-ci.yml`。
启用仓库自动化时，请使用具备 `workflow` 权限的账号或 Token，将其复制到 `.github/workflows/ci.yml`。

生产环境的 MPA 回退、API 代理和本地 PostgreSQL 服务栈配置请参见 `deploy/nginx.conf` 与 `compose.yaml`。

## 许可证

GPL-3.0。首批工具概念迁移自 `it-tools`（GPL-3.0）；复制或改编代码时请保留上游署名。
