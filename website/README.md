# Top Skills Daily 静态站点

站点代码独立维护于本目录；`../skills/*.md` 是唯一的内容来源，构建过程只读取，不修改这些文件。无需后端、数据库或运行时 API。

## 本地开发

需要 Node.js 22 或更新版本：

```sh
cd website
npm ci
npm test
npm run build
npx --yes serve dist
```

使用本地 HTTP 服务打开命令输出的地址；不要直接用 `file://` 打开，否则浏览器可能阻止加载索引。修改源码或 Skills 后重新执行 `npm run build`。

## 架构与内容维护

- `scripts/content.mjs`：解析并验证每期 Markdown 元数据，渲染和净化 Markdown。
- `scripts/build.mjs`：读取所有 Skills，生成 `dist/skills.json`、静态详情页及站点资源。
- `src/`：原生 HTML、CSS 和 JavaScript；浏览器本地完成全文搜索、分类筛选和排序，筛选条件保存在 URL 中。
- `tests/`：元数据及 Markdown 安全处理测试。
- `dist/`：构建产物，不提交到 Git。

新增一期只需按现有格式添加 `skills/*.md`：文件名使用小写字母、数字和连字符；标题包含期数、名称及日期，并包含「源码仓库」「分类」「推荐日期」「一句话定位」字段。构建会拒绝缺失字段、重复期数、错误日期及无效仓库链接。分类直接来源于文档，无需维护额外映射。搜索索引包含正文；详情页呈现完整 Markdown。原文中的星数等数据为推荐当日记录，并非实时数据。

## Cloudflare Pages 自动发布

本项目使用 **Cloudflare Pages Direct Upload**，GitHub Actions 构建并通过 Wrangler 上传静态产物。先在 Cloudflare 创建 Direct Upload 类型的 Pages 项目，设置生产分支为 `main`；不要同时为同一个项目配置 Git 集成。Git 集成项目与 Direct Upload 项目的部署方式不可互换。

在 GitHub 仓库的 **Settings → Secrets and variables → Actions** 中设置：

1. Secrets：`CLOUDFLARE_ACCOUNT_ID`，Cloudflare 账户 ID。
2. Secrets：`CLOUDFLARE_API_TOKEN`，具有该账户 **Cloudflare Pages / Edit** 权限的 API Token。
3. Variables：`CLOUDFLARE_PAGES_PROJECT_NAME`，已创建的 Pages 项目名称。

推送到 `main` 或在 `main` 手动触发 `.github/workflows/pages.yml` 会测试、构建并发布到生产环境；Pull Request 和其他分支的手动运行只执行测试和构建，不使用部署凭据。工作流固定以 `main` 作为生产分支；如仓库或 Pages 使用其他生产分支，请同步修改工作流中的触发分支、部署条件及 `--branch`。请勿在仓库中提交 API Token。

参考：[Cloudflare Pages Direct Upload CI 文档](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/)。
