# Top Skills Daily 静态站点

站点代码独立维护于本目录；`../skills/*.md`（中文）和 `../skills-en/*.md`（英文）是内容来源，构建过程只读取，不修改这些文件。英文内容由人工提供；在两种语言内容配齐前，构建和部署会失败。无需后端、数据库或运行时 API。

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

- `scripts/content.mjs`：按语言解析并验证每期 Markdown 元数据，渲染和净化 Markdown。
- `scripts/build.mjs`：验证中英文内容配对，生成 `dist/skills.json`、`dist/skills-zh.json`、静态详情页及站点资源；`scripts/i18n.mjs` 维护页面文案。
- `src/`：原生 HTML、CSS 和 JavaScript；浏览器本地完成全文搜索、分类筛选和排序，筛选条件保存在 URL 中。
- `src/x-updates.js`、`src/x-updates.css`：所有页面共用的 X 动态浮窗，构建时按期数倒序从中文原文中选取最新的 `@ITopSkills` 帖子链接，帖子 ID 作为字符串写入页面；最新版尚未发布 X 帖子时使用更早一期。只在首次展开时加载 X 官方 Embedded Post 脚本；若没有帖子或加载失败，提供账号链接。组件配色跟随系统明暗偏好。
- 首页显示最新已收录帖子；中英文详情页均优先显示该期中文原文中的帖子，没有对应帖子时回退到最新已收录帖子。
- `tests/`：元数据及 Markdown 安全处理测试。
- `dist/`：构建产物，不提交到 Git。

默认首页 `/` 和详情页 `/skills/<slug>/` 为英文；中文首页 `/zh/`，详情页 `/zh/skills/<slug>/`。页眉语言链接指向同一期的另一版本；首页切换保留查询参数。分类名直接来自各语言文档，不做翻译映射：切换时若原分类名不存在，将保留筛选值并显示空结果，可清除筛选或选择目标语言的分类。两种语言的页面都有 canonical 和 hreflang 链接。

新增一期需要同时添加 `skills/<slug>.md` 和人工翻译的 `skills-en/<slug>.md`：slug 仅使用小写字母、数字和连字符；两边期数、slug、日期和源码仓库链接必须完全一致。中文格式保持不变；英文格式如下：

```md
# Ep. 39 · craft-anything (2026-12-01)

**Repository:** https://github.com/storytold/craft-anything
**Category:** Coding & Productivity
**Date:** 2026-12-01
**Summary:** Human-written English summary.
```

英文分类按正文选择 `Coding & Productivity`、`Design & UI`、`Security & Auditing`、`Search, Data & Reverse Engineering`、`Official Collections & Specials` 或 `Other`。构建会拒绝缺失字段、重复期数、两边期数不一致、配对字段不一致、错误日期及无效仓库链接。搜索索引包含正文；详情页呈现完整 Markdown。原文中的星数等数据为推荐当日记录，并非实时数据。

## Cloudflare Pages 自动发布

本项目使用 **Cloudflare Pages Direct Upload**，GitHub Actions 构建并通过 Wrangler 上传静态产物。先在 Cloudflare 创建 Direct Upload 类型的 Pages 项目，设置生产分支为 `main`；不要同时为同一个项目配置 Git 集成。Git 集成项目与 Direct Upload 项目的部署方式不可互换。

在 GitHub 仓库的 **Settings → Secrets and variables → Actions** 中设置：

1. Secrets：`CLOUDFLARE_ACCOUNT_ID`，Cloudflare 账户 ID。
2. Secrets：`CLOUDFLARE_API_TOKEN`，具有该账户 **Cloudflare Pages / Edit** 权限的 API Token。
3. Variables：`CLOUDFLARE_PAGES_PROJECT_NAME`，已创建的 Pages 项目名称。

推送到 `main` 或在 `main` 手动触发 `.github/workflows/pages.yml` 会测试、构建并发布到生产环境；Pull Request 和其他分支的手动运行只执行测试和构建，不使用部署凭据。工作流固定以 `main` 作为生产分支；如仓库或 Pages 使用其他生产分支，请同步修改工作流中的触发分支、部署条件及 `--branch`。请勿在仓库中提交 API Token。

每日内容生成和 X 发帖/链接写回由此工作流以外的流程负责。将真实帖子链接写入对应中文 Markdown 并推送到 `main` 后，此工作流构建时自动选取最新有效链接并部署，不需要手动修改帖子 ID、维护额外 JSON 或定时轮询。新一期必须同时有符合配对规则的中英文文档，否则构建不会部署。若由另一个 GitHub Actions 工作流使用默认 `GITHUB_TOKEN` 推送，GitHub 通常不会因此触发新的 `push` 工作流；需由上游流程使用适当授权的 GitHub App 安装令牌或个人访问令牌推送，或显式触发现有的 `workflow_dispatch`。参见 [GitHub 的工作流触发说明](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow)。

部署失败时，先检查上述配置是否设置在此仓库的 Actions **repository secrets / variables** 中，名称必须完全一致。项目名称属于 **Variables**，不是 Secrets；工作流没有配置 GitHub Environment，因此仅设置在 Environment 中的值不会传入。若出现 `CLOUDFLARE_API_TOKEN` 未设置或 `--project-name=` 为空，补齐配置后，在 GitHub Actions 中重新运行失败的工作流。配置检查只确认值非空；如果仍部署失败，请检查 Token 权限、账户 ID 和 Pages 项目名称是否匹配。

参考：[Cloudflare Pages Direct Upload CI 文档](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/)。
