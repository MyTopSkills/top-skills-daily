# 第 17 期 · archify（2026-11-09）

**源码仓库：** https://github.com/tt-a1i/archify
**分类：** 设计与 UI
**推荐日期：** 2026-11-09

**一句话定位：** 一句话，让 AI 把你的想法或整个代码仓库，变成一张能点开、能搜索、能追踪的交互式架构图。

## 为什么选它

- **星数（GitHub 仓库页实测，2026-11-09 00:56 UTC）：94,735 stars、6,463 forks**；许可证 Apache-2.0（早期版本为 MIT，现已转为 Apache-2.0）。
- **涨得快：** 近 7 天新增约 2,360 星（reporadar，2026-11-08 数据）；近 30 天新增 16,067 星（opensourcedex）；10 月 14 日 83,343 星 → 11 月 9 日 94,735 星，26 天涨约 1.1 万星。
- **登顶过：** 2026 年 9 月 1 日登上 GitHub Trending 周榜全语言第 1 名（作者当日截图，README 有收录）；累计 61 次登上 trending（reporadar）。
- **装机量：** skills.sh 上显示 130K+ 安装。
- **够新：** 最新稳定版 v3.2.0（2026-10-19 发布），仓库最近更新为 2026-11-08；作者为 Tu Shaokun（网名“也无风雨也雾晴”，X：@t20000622yy）。
- **选它而非本周其他热门的原因：** 本周涨幅靠前的 skill 多为开发方法论合集（如 superpowers、mattpocock/skills 第 15 期已推过）；Archify 是“画图”这个具体刚需的标杆解法，10 种图型 + 校验后交付的机制与众不同，且有可验证的真实仓库实测案例，适合做一期。

## 详细功能描述

Archify 是一个给编程 agent 用的画图技能，支持 Claude Code、Codex CLI、Cursor、OpenCode（另有社区版 DeepSeek Harness 插件）。它解决的核心问题是：**AI 画的架构图常常是“看着像、实际错”的 Mermaid 拼贴**——节点是编的、连线是猜的、放进 PR 没人敢信。

它的机制是“先写结构、再校验、最后渲染”，而不是让模型直接画图：

- **类型化 JSON 中间表示（Typed JSON IR）：** agent 先根据你的描述或仓库代码，写出一份带 schema 的结构化 JSON，描述节点、连线、层级与边界；图不是画出来的，是“编译”出来的。
- **校验后才交付：** 内置校验器逐项检查 schema、布局、HTML/SVG、路由与标签；任何一项不过，图不会替换掉上一次的好版本，失败时返回机器可读的“修复收据”（规则编号 + 精确位置 + 允许的修复方式），agent 按收据修两轮。
- **10 种图型：** 架构图、流程图、时序图、数据流图、生命周期图、ERD、类图、树形图、时间线、瀑布图（后 5 种为 v3.1 新增）；另有 Architecture Delta：把改动前后的两个快照做 Before / Delta / After 对比，增、删、改、移逐项列出。
- **一页纸答疑（Explainer，v3.2 新增）：** 不只给一张图，还能就一个问题给出一页答案——结论先行，每块面板答一个问题，论点带编号引用，仓库片段钉在某个 commit 上可点开核对。
- **源码证据（Source evidence）：** 画仓库架构时，节点会标 `SRC n`，点开即跳到 Git 校验过的具体文件与行号（钉在某一个公开 commit），不是“大概在这个文件里”。
- **交互查看器：** 成图是单个自包含 HTML 文件：搜节点、点节点看上下游、沿连线追踪路径、按角色对比（Lens）、演示模式、深色/浅色主题；导出 PNG、SVG、WebM 动图与 1200×630 分享卡；离线打开也能用。
- **诚实交互：** README 明确写着：聚焦、溯源、路径、角色对比等交互只复用“作者写明的节点与关系”，不凭空发明拓扑、不声称运行时影响；时间线与瀑布图的示例数据如为示意会明确标注。

## 典型应用场景

1. **新人接手老仓库：** 一句话“画出这个仓库的运行时架构”，8–12 个核心组件 + 主路径 + 信任边界，节点点开就是源码行，半天读代码变成十分钟看图。
2. **讲清楚一次请求：** 画缓存未命中时序图——浏览器 → API → Redis，未命中再查 PostgreSQL 并回填缓存，路径高亮，一眼看懂。
3. **PR 评审 / 设计评审：** Architecture Delta 对比改动前后快照，哪些服务新增、哪条边改道、哪个节点移动，逐项列出，不用再靠口头描述。
4. **事故复盘：** Timeline 把发布、监控、响应各方事件放在同一时钟的不同泳道上，时间是实测还是示意分得清清楚楚。
5. **给非技术同事讲方案：** 一页纸 explainer——结论先行、论据带编号引用，产品、运营也能直接看懂、直接转发。
6. **不止代码：** 社区有人把上海 CityWalk 攻略做成四日交互行程表（按天切换、点地点看详情、跳高德/小红书），行程图本身就成了旅途小工具。

## 架构说明

工作流分五步（README “How it works” 一节原文）：

1. **Generate（生成）：** agent 根据你的描述写出类型化 JSON IR。
2. **Validate（校验）：** 内置校验器与布局规则检查这份 JSON；失败时返回带规则编号的机器可读 JSON，指出精确的本地修复点。
3. **Preview（预览，可选）：** 本地回环桌面会话监听一份 JSON 文件，只在最新候选通过全部检查后刷新；失败时保留上一次通过校验的图。
4. **Deliver（交付）：** 同目录候选文件渲染并检查通过后，才原子替换目标文件，可选 `--open` 直接打开。
5. **Iterate（迭代）：** 在聊天里继续说“加一个 Redis”“把鉴权移到左边”“高亮回滚路径”，agent 只改 JSON 中对应部分，其余结构保持稳定。

```
你的描述 / 代码仓库
      │  agent 阅读并写出 Typed JSON IR
      ▼
  校验器（schema / 布局 / HTML·SVG / 路由 / 标签）
      │  失败 → 修复收据（规则编号 + 位置 + 修复方式）
      ▼ 通过
  确定性渲染器 → 自包含 HTML（SVG + 交互查看器）
      │  导出 PNG / SVG / WebM / 分享卡
      ▼
  浏览器打开：搜索 / 溯源 / 路径追踪 / 角色对比 / 演示
```

仓库 README 中的真实架构图示例（官方实测案例图，非示意图）：

![MCO runtime architecture generated from the public mco-org/mco repository](https://raw.githubusercontent.com/tt-a1i/archify/main/docs/assets/mco-runtime-share-card.png)

上图为 Archify 对公开仓库 `mco-org/mco` 在 commit `9f1a1cf` 的溯源结果（README “Understand a real repository” 一节），交互版见 https://archify.si/cases/mco-runtime.architecture.html

## 安装 / 使用方式

```bash
# 一行装好（全局）
npx skills add tt-a1i/archify -g
```

或直接对 agent 说（无需先安装）：

```
Install Archify for me by reading https://raw.githubusercontent.com/tt-a1i/archify/main/llms.txt
```

装好后直接描述需求即可，无需先有仓库：

```
Use Archify to draw: Browser -> API -> Redis cache -> PostgreSQL fallback.
```

读仓库画架构：

```
Analyze this repository, then use archify to create a high-level runtime architecture diagram.
Show 8–12 core components, one primary path, external dependencies, and trust boundaries.
```

继续迭代：“Add authentication”“Highlight the cache-miss path”“Switch to the light theme”。

试用不安装：`npx skills use tt-a1i/archify@archify --agent codex`。另有更新提醒机制（约每天检查一次稳定版清单，不下载、不自动升级，可用 `ARCHIFY_UPDATE_CHECK_DISABLED=1` 关闭）。

---

## 源码与相关链接

- 仓库：https://github.com/tt-a1i/archify
- 官网：https://archify.si
- 许可证：Apache-2.0（仓库页实测，2026-11-09）
- 语言：JavaScript；需 Node.js 18+；支持 Claude Code、Codex CLI、Cursor、OpenCode

## 抖音文案

- 标题：一句话，代码自己画成架构图？
- 正文：一句话就能让 AI 把想法变成可交互的架构图，Archify 7 天涨了 2,300+ 星，还登顶过 GitHub 周榜第一。读老仓库、讲清一次请求、事故复盘都有图可看，源码免费：github.com/tt-a1i/archify。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Archify #架构图

## YouTube 文案

- Title: One Sentence — and Your Code Draws Itself? | Archify
- Description: Archify turns one sentence into an interactive architecture diagram you can click. 94K stars on GitHub, once #1 on GitHub Trending weekly, 130K+ installs on skills.sh. Source code: github.com/tt-a1i/archify — install with: npx skills add tt-a1i/archify -g
- Tags: #TopSkillsDaily #AIAgent #OpenSource #Archify #ArchitectureDiagram

## 视频与发布

- X：未发 X
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-09）实测，星数会持续增长，请以仓库页面实时数据为准。*
