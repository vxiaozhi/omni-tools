[English](README.md) | 简体中文

# OmniTools

OmniTools 是一个基于 Vite 多页应用、React、TypeScript 与 Tailwind CSS 的纯静态、本地优先在线工具集合。公开站点不感知后端：所有页面都是真实静态路径，每个工具都运行在强制隔离的沙箱 iframe 中。

## 快速开始

要求 Node.js 22+。

```bash
npm ci
npm run dev
```

构建纯静态产物：

```bash
npm run build
npm run preview
```

`dist/` 会生成真实目录形式的 `/`、`/zh/`、`/tools/<pluginId>` 与
`/zh/tools/<pluginId>`，并包含 `/plugins/` 沙箱入口、`/protocol/` 协议契约、
`sitemap.xml` 和 `robots.txt`。产物可直接部署到静态主机，不需要 rewrite 规则或应用后端。

## 架构

- `src/tools/<pluginId>/` 是自包含插件目录：`manifest.json`、界面、纯逻辑、测试与本地化文案。
- `manifest.json` 是身份、分类、标签、图标、能力、入口、文案与基础排序的唯一事实源。
- 插件作为不可信代码运行在 `<iframe sandbox="allow-scripts">` 中，使用 opaque origin 与基于脚本哈希的 CSP。插件无法访问网络、宿主 DOM、Cookie、持久存储，也不能弹窗、提交表单、下载或顶层导航。
- 首版只提供三项宿主代理能力：`file.read`、`clipboard.write`、`download.create`。每项请求都会进入宿主授权面板，必须由用户显式操作后才能完成。
- 输入与结果只保存在内存。只有用户点击“生成状态链接”时，才会把有大小限制、带版本号的数据写入 URL fragment；社交分享始终使用规范工具链接。
- 宿主提供框架无关的插槽与 DOM 事件。私有部署可通过 Custom Elements 挂载增强功能，不导入公开前端 React 内部代码，也不能访问工具 iframe。

完整契约见[架构说明](docs/architecture.md)、[插件开发指南](docs/plugin-authoring.md)与[发布说明](docs/releasing.md)（英文）。

## 首批工具

- JSON 查看与格式化
- URL 编码与解码
- Base64 字符串转换
- 文本哈希生成器
- UUID v4 生成器
- 日期与时间戳转换

## 验证

```bash
npm run lint
npm test
npm run build
npm run verify:extension
npm run build:tool -- json-viewer
npx playwright test
npm run release
```

`verify:extension` 使用仅用于 CI 的 fixture 插件验证无需修改宿主路由或主构建代码即可增加插件。Playwright 验证真实静态路径、opaque origin 隔离、CSP/网络阻断、文件/剪贴板/下载的显式宿主授权，以及仅在显式操作后生成分享状态。

## 发布与供应链

维护者控制的 tag 工作流会生成不可变 tar 包、逐文件清单、SHA-256、CycloneDX SBOM 与构建来源记录。私有部署必须锁定版本、地址、摘要与 hostProtocol 主版本，不得跟随 `latest`。

## 贡献与许可

项目采用 GPL-3.0-or-later，提交必须包含 DCO `Signed-off-by`。详见 [CONTRIBUTING.md](CONTRIBUTING.md) 与 [SECURITY.md](SECURITY.md)。

首批工具行为迁移自 [it-tools](https://github.com/CorentinTh/it-tools)，版权归 Corentin Thomasset 及贡献者所有，并以 GPL-3.0-or-later 分发。新增迁移工具时必须保留上游声明。
