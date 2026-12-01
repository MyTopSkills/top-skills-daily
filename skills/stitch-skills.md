# 第 29 期 · stitch-skills（2026-11-21）

**源码仓库：** https://github.com/google-labs-code/stitch-skills
**分类：** 设计与 UI
**推荐日期：** 2026-11-21

**一句话定位：** 让你的 coding agent 学会开 Google Stitch 的技能包——16 个技能、3 个插件，把“一句话出设计稿”和“设计稿变 React 代码”打通。

## 为什么选它

- **本周 GitHub Trending 周榜第 2（2026-11-21 00:56 UTC 实测），当日榜第 10：** 不是旧仓库翻红，是这周正在被全网点开的仓库，同榜还有 modern-web-guidance（第 15 期已推荐）、last30days（第 27 期）、claude-trading-skills（第 25 期）。
- **星数（GitHub 仓库页实测，2026-11-21 00:56 UTC）：11,037 stars、1,407 forks**；Apache-2.0；建仓 2026-01-16，已提交 112 次。
- **正在涨，不是涨完：** 11 月中旬一天涨约 370 星、冲过 9,700 星（asadwebs 2026-11-17 实测记录）；几天后 AI Frontier Post 实测为 10,109 星、周榜第 7；今天实测 11,037 星。一周内从 9.7K → 11K，涨势仍在继续。
- **不是死仓库：** 最新提交就是昨天 2026-11-20（合并 PR #105，修 shadcn Tailwind v4 适配）；上一次发布是 2026-05-18，这波热度不是新版本带起来的，是社区发现潮——DEV、AI Frontier Post、runany.dev 本周都出了实测教程，在干净沙箱里把 16 个技能从安装到出图、转代码完整跑通。
- **系列新机制：** 前 28 期讲过设计技能（Hallmark、Impeccable、diagram-design）、讲过 MCP 工具（REA），但 stitch-skills 是第一个讲“技能层叠在 MCP 之上”的：MCP 只给工具，技能给“什么时候、按什么顺序、用什么话术调这些工具”的判断。这是 Agent Skills 开放标准（agentskills.io）在 Google Labs 的落地样本。
- **诚实说明：** 按任务第 6 条，本期选的是近两周最热而非全新发布——仓库 1 月就建了，最近没有大版本发布；热度来自 11 月的发现潮 + 持续维护。README 最后一行也写明：这不是 Google 官方支持的产品，不参与 Google 开源漏洞奖励计划，支持靠维护者。

## 详细功能描述

Stitch 是 Google Labs 的 AI 界面设计工具：一句话描述，它就生成界面稿，还能对话式改稿。Stitch 本身早就提供了一个 MCP 服务器（托管在 `https://stitch.googleapis.com/mcp`），把生成、编辑、管理设计的操作暴露成工具。但 MCP 只给了一把散装工具——agent 知道能调什么，却不知道该先调哪个、提示词该怎么写、生成完怎么校验。stitch-skills 就是补上这一层的 16 个技能：每个技能是一个文件夹，里面是 SKILL.md（任务总控）+ scripts（可执行校验）+ references（知识库）+ examples（黄金标准示例），agent 按需加载，用完即走。

- **stitch-design（6 个技能，设计端）：** `generate-design` 文字或图片生成新界面、改现有界面、一次出 1–5 个变体（creativeRange 分 REFINE / EXPLORE / REIMAGINE 三档，aspects 可指定只改布局、配色、图片、字体或文案）；`code-to-design` 把现成前端代码（React、Vue 等）反向抽成 Stitch 设计稿——设计稿和代码双向都能走；`manage-design-system` 上传 DESIGN.md、给全项目套主题；`extract-design-md` 从源码里抽出一份完整的 DESIGN.md；`extract-static-html` 从跑着的 Web 应用里抽自包含静态 HTML（CSS、图片全内联）；`upload-to-stitch` 把本地素材、mockup、HTML 传进 Stitch 项目。
- **stitch-build（5 个技能，代码端）：** `react-components` 把 Stitch 界面转成 React 组件系统，带自动化校验与设计 token 一致性检查；`react-native` 转成可直接上线的 React Native 组件（StyleSheet + 平台专属代码）；`react-vite-dashboard` 转成 React + Vite 仪表盘（TanStack Query、DESIGN.md token、Web3 读取模式）；`shadcn-ui` 按 shadcn/ui 专家方式搭应用；`remotion` 用 Remotion 把 Stitch 项目生成带平滑转场和缩放的 walkthrough 视频。
- **stitch-utilities（5 个技能，工具层）：** `enhance-prompt` 把“做个设置页”这种模糊想法改写成 Stitch 优化过的专业提示词；`design-md` 分析 Stitch 项目生成语义化 DESIGN.md；`site-md` 按项目简介合成一份 SITE.md 项目宪法；`taste-design` 生成强制高级、反通用 UI 标准的 DESIGN.md；`stitch-loop` 最特别——自主建站循环（见下）。
- **提示词增强流水线（generate-design 的核心机制，照录 SKILL.md）：** 调任何生成工具之前，agent 必须先增强提示词：①查项目（`list_projects`，没有就 `create_project`）和设计系统（有就直接用项目级 token，生成提示词里绝不写颜色字体）；②查 `design-mappings.md` 把模糊词换成专业词——“Make a nice header” → “Sticky navigation bar with glassmorphism effect and centered logo”；③按模板结构化最终提示词，只写布局、内容、结构，绝不写 hex 色值、字体名、圆角值（这些由设计系统在项目级统一管，写进去会冲突）；④每次调用后必须把 `outputComponents` 里的文字描述和建议展示给用户。
- **stitch-loop 自主建站循环（接力棒模式）：** `.stitch/next-prompt.md` 是接力棒文件（YAML frontmatter 写 page 名，正文写任务 + 必须附上的 DESIGN.md 设计系统块）。每轮循环：读棒 → 读 `.stitch/SITE.md`（愿景、站点地图、路线图，别重建已有页面）→ 调 Stitch MCP 生成页面 → 把 HTML 落到 `site/public/`、修相对路径、接好导航 → 可选 Chrome DevTools MCP 视觉校验（起本地服务、截图、与 Stitch 截图比对保真度）→ 更新 SITE.md 地图打勾 → 写好下一棒再收工。驱动方式不限：GitHub Actions 监听棒文件变化、人工逐轮审、agent 链式分发、手动重复跑都行。
- **校验是硬门（react-components，照录 SKILL.md）：** “Phase 1 只有全部界面都经 `scripts/fetch-stitch.sh` 下载并目视审计后才算完成；不走这一步直接读本地文件是禁止的。”生成组件还有 AST 校验门：每个组件文件必须含一个名为 `[ComponentName]Props` 的 `Readonly` TypeScript 接口，没有就 `npm run validate` 失败。设计 token 一致性也是校验项。
- **跨 agent 可移植是卖点，也是照妖镜：** 同一份技能在 Codex、Claude Code、Cursor、Gemini CLI、Antigravity 里都能装，OpenCode 需手动装；Codex 用 `codex plugin marketplace add … --sparse` 只拉需要的插件目录；Claude Code / Cursor 用 `npx plugins add`；但各家对技能发现、安装、元数据的处理并不完全一致（DEV 长文专门拆了这层 plumbing），OpenCode 还要求 skill 名必须是小写 kebab-case、`stitch::…` 这种名字要先改名。
- **先决条件（装之前要知道）：** 技能本身是免费的文字指令，但要先按 Stitch 官方文档配好 Stitch MCP 服务器——没有 MCP，技能是惰性的，调不动任何工具。MCP 服务器由 Google 托管，不用自己部署。

## 典型应用场景

1. **一句话出约会应用浏览页：** 对 agent 说 “Make a browse tab for a mobile app for romance and date night ideas.”（README 原句）——先增强提示词、再调 Stitch 生成、最后把 HTML 和截图下载到 `.stitch/designs/`。
2. **旧前端代码反向进设计稿：** “Upload the frontend code at `/path/to/dashboard` into a Stitch project named 'Dashboard-Migration-2026'.”（README 原句）——code-to-design 把跑着的代码抽回 Stitch，改完再转回 React，设计稿和代码来回走。
3. **一句话建 5 页作品集站：** “Build a 5-page portfolio website with Stitch.”（README 原句）——stitch-loop 接力棒一页一页自动建，每页都套同一份 DESIGN.md，导航自动接好，Chrome DevTools MCP 逐页截图验保真。
4. **设计稿批量转 React 组件：** “Convert all screens in Stitch project `projects/123` to React components.”（README 原句）——react-components 逐屏取设计 JSON、下载、审计、生成带 Props 接口的组件，`npm run validate` 不过就修到过。
5. **给 Stitch 项目定设计宪法：** “Upload our design system from `.stitch/DESIGN.md` and apply it to all screens.”（README 原句）——manage-design-system 把品牌 token 钉在项目级，之后所有生成提示词都不再写颜色字体，视觉统一由系统保证。

## 架构说明

仓库 README 里有完整的 Repository Structure 树（文字版），没有内嵌架构图片（2026-11-21 实测），架构按 README 与各 SKILL.md 转写，未编造图片链接：

- **三层：技能层 → MCP 层 → Stitch 服务层。** 用户一句话 → agent 按需加载技能（启动时只看到技能名和描述，约 100 token；用到时才加载 SKILL.md 正文，再按需加载 references）→ 技能按 SKILL.md 的步骤调 Stitch MCP 工具（`generate_screen_from_text`、`edit_screens`、`generate_variants`、`list_projects`、`create_project`、`get_screen` 等）→ Stitch MCP 服务器（Google 托管，`https://stitch.googleapis.com/mcp`）→ Stitch 生成/编辑设计 → 回吐 `outputComponents`（文字描述 + 建议 + HTML/截图下载链接）→ agent 下载到本地 `.stitch/designs/`、更新 `.stitch/metadata.json`。
- **技能本体（`plugins/`，3 个插件 × 16 个技能）：** `stitch-design/`（generate-design、code-to-design、manage-design-system、extract-design-md、extract-static-html、upload-to-stitch）；`stitch-build/`（react-components、react-native、react-vite-dashboard、remotion、shadcn-ui）；`stitch-utilities/`（design-md、enhance-prompt、site-md、stitch-loop、taste-design）。每个技能文件夹结构统一：`SKILL.md`（任务总控）+ `scripts/`（可执行校验，如 react-components 的 `fetch-stitch.sh`）+ `resources/` 或 `references/`（知识库：设计映射、提示词关键词、检查清单、风格指南）+ `examples/`（黄金标准示例，如 generate-design 的 enhanced-prompt.md）。
- **本地工程文件（`.stitch/`，stitch-loop 的工作区）：** `metadata.json`（Stitch 项目 ID 与每屏的 id、sourceScreen、画布坐标、尺寸，必须持久化）；`DESIGN.md`（视觉设计系统）；`SITE.md`（站点愿景、地图、路线图、创意池）；`next-prompt.md`（接力棒：下一页任务）；`designs/`（Stitch 输出暂存：每页 .html + .png）。产出物在 `site/public/`（可直接发布的页面）。
- **宿主适配层：** `.agents/plugins/`（Codex 用 marketplace-index.json 做发现）；Claude Code / Cursor 走 `npx plugins add`；OpenCode 手动拷技能文件夹 + 在 opencode.json 里加远程 MCP 入口；每个 agent 的工具名差异（如 OpenCode 的 `webfetch` / `bash` vs Claude 的 `web_fetch` / `run_command`）由技能内提示词适配。
- **校验门：** react-components 的 Phase 1 下载 + 目视审计门、AST 校验（Props 接口）与 `npm run validate`；stitch-loop 的可选 Chrome DevTools MCP 视觉比对门；各技能的“不走捷径”规则（如 generate-design 禁止跳过提示词增强、禁止用全量重生成代替针对性编辑）。

```
你一句话 ──▶ agent 按需加载技能（SKILL.md + 恰好需要的 references）
                │
                ▼
        提示词增强：查项目/设计系统 → 模糊词换专业词 → 结构化模板（只写布局内容，不写颜色字体）
                │
                ▼
        调 Stitch MCP（Google 托管）：generate_screen_from_text / edit_screens / generate_variants …
                │
                ▼
        Stitch 出图 → outputComponents（文字描述 + 建议 + HTML/截图下载链接）
                │
                ▼
        下载到 .stitch/designs/ → 更新 metadata.json → 需要时转 React/RN/视频
                │
                ▼
        stitch-loop：写好下一棒 .stitch/next-prompt.md，循环继续建站
```

## 安装 / 使用方式

```bash
# 前置：先按 https://stitch.withgoogle.com/docs/mcp/setup/ 配好 Stitch MCP 服务器
# （托管在 https://stitch.googleapis.com/mcp，不用自己部署；没有它技能调不动）

# 方式 A — 通用（Claude Code / Cursor / Codex / Gemini CLI 等）：
npx skills add google-labs-code/stitch-skills

# 方式 B — Codex（推荐，sparse 只拉需要的插件目录）：
codex plugin marketplace add google-labs-code/stitch-skills --ref main \
  --sparse .agents/plugins \
  --sparse plugins/stitch-design \
  --sparse plugins/stitch-build \
  --sparse plugins/stitch-utilities

# 方式 C — Claude Code / Cursor（装进当前项目 / 工作区）：
npx plugins add google-labs-code/stitch-skills --scope project --target claude-code
npx plugins add google-labs-code/stitch-skills --scope workspace --target cursor

# 方式 D — OpenCode（手动）：
mkdir -p .opencode/skills
cp -R plugins/stitch-design/skills/generate-design .opencode/skills/generate-design
# 再在 opencode.json 里加 stitch 远程 MCP 入口（见 README）

# 上手（装完直接说一句话）：
# > Make a browse tab for a mobile app for romance and date night ideas.
# > Edit the login screen to add a 'Remember Me' checkbox and change the button color to blue.
# > Build a 5-page portfolio website with Stitch.
# > Convert all screens in Stitch project `projects/123` to React components.
# > Upload our design system from `.stitch/DESIGN.md` and apply it to all screens.
```

- **先配 MCP 再装技能：** 技能是文字指令，Stitch MCP 是手；顺序反了会调不动。
- **设计系统先行：** 生成前先让 agent 查项目有没有设计系统——有就直接用，没有先跑 manage-design-system 或 design-md 生成一份 DESIGN.md；生成提示词里不要自己写颜色字体。
- **改稿优先编辑、别重生成：** 布局没大错就用 Edit 流针对性改，一次改一处；只有根本布局错了才重生成。
- **注意 OpenCode 改名：** skill 名 `stitch::…` 在 OpenCode 里要改成小写 kebab-case 且与文件夹同名，否则加载不到。

---

## 源码与相关链接

- 源码仓库：https://github.com/google-labs-code/stitch-skills
- Stitch 官网 / MCP 设置：https://stitch.withgoogle.com （MCP 设置页：https://stitch.withgoogle.com/docs/mcp/setup/）
- Agent Skills 开放标准：https://agentskills.io
- 许可证：Apache-2.0（仓库页实测，2026-11-21）
- 出品方：google-labs-code（Google Labs）；README 明确：不是 Google 官方支持的产品
- 实测参考：DEV 长文 https://dev.to/mech_app_ai/stitch-skills-how-googles-agent-skills-standard-turns-mcp-servers-into-reusable-workflow-2la6 ；AI Frontier Post 实测教程 https://aifrontierpost.com/articles/stitch-skills-google-stitch-design-tutorial/ ；runany.dev https://runany.dev/blog/stitch-skills/

## 抖音文案

- 标题：让 AI 自己开设计工具？Google 这招绝了
- 正文：stitch-skills 是 Google Labs 的技能包，16 个技能教你的 coding agent 用 Stitch MCP 出设计稿、再转成 React 代码。本周 GitHub Trending 周榜第 2，11,037 星，源码在 google-labs-code/stitch-skills。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Stitch
- 发布由用户手动操作。

## YouTube 文案

- Title: Teach Your Agent to Design in Google Stitch
- Description: stitch-skills is a Google Labs skill pack — 16 agent skills that teach your coding agent to design in Google Stitch over MCP, then turn designs into React code. #2 on GitHub Trending this week with 11,037 stars. Source: google-labs-code/stitch-skills.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Stitch #GoogleLabs
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2123949797703061683)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-21）实测，星数会持续增长，请以仓库页面实时数据为准。*
