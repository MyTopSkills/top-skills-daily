# 第 7 期 · baoyu-design（2026-10-30）

**源码仓库：** https://github.com/JimLiu/baoyu-design
**分类：** 设计与 UI
**推荐日期：** 2026-10-30

**一句话定位：** 把 Claude Design（claude.ai/design 背后的设计引擎）打包成可在本地 agent 里跑的 Agent Skill：不用上网站、不用另开订阅，直接在编辑器里让 agent 生成高保真 UI 原型、落地页、仪表盘和幻灯片，产出都是可直接交付的自包含 HTML。

## 为什么选它

- **10 月 29 日单日暴涨**：第三方 trending 追踪（Early Signal，2026-10-29）记录它单日新增 **1,087 star**、当时总量 **5,027 star**；2026-10-30 早上仓库页面实测已达 **5,113 stars、369 forks**——一天之内仍在涨，是过去一周内热度上升最快的 skill 之一。
- **说清楚一点**：这个仓库创建于 2026-06-07，并不是 10 月 29 日当天新建的；它入选的原因是 10 月 29 日的单日暴涨，而不是“昨天刚发布”。按本栏规则，这属于“近一周热度快速上升”，不硬凑冷门。
- **切中一个真实痛点**：claude.ai/design 的设计能力一直只能在网页上用，离线、进项目、按品牌规范出图都不方便。baoyu-design 把它整个搬进本地 agent，设计稿直接落在自己的仓库里，能版本管理、能接着改——这正是昨天 Hallmark“验页”之后、大家自然会问的下一步：页面能不能直接在本地生成。
- **一个仓库、五个 skill**：主 skill 之外还带 4 个 Artifact skill（幻灯片、画布、设计系统、仪表盘），不是只有一个 SKILL.md 的单点工具。

## 详细功能描述

baoyu-design 的核心判断是：**设计能力不应该只属于一个网站，而应该属于你正在用的 agent**。它把 Anthropic 的 Claude Design 技能重新打包（README 明确说明：这是独立社区项目，未获 Anthropic 背书），让本地 agent 按同一套方法论出图：

1. **主 skill：baoyu-design**：做 UI 高保真稿、交互原型、线框图、落地页、仪表盘、移动端 App、幻灯片，产出为 `designs/<project>/` 下的自包含 HTML。
2. **四个 Artifact skill，各管一种可编辑成品**：
   - `claude-slides`：幻灯片（`deck.json` + 每页一个 HTML），编辑器里可全屏演示、改字、拖拽、加图表，可导出 PDF、HTML 或 PowerPoint；
   - `claude-design`：画布（多画板并排，如落地页 + 手机版并排），可当可交互原型播放，导出 HTML、PDF 或 PNG；
   - `claude-design-system`：设计系统（token、品牌手册 README、组件预览、字体、素材组），可从组件库导入真实组件做实时预览；
   - `claude-dashboard`：数据仪表盘（CSV / TSV / JSON 数据集 + 图表、数字、表格），图表实时计算，Sources 面板能把每个数字追溯到原始数据行。
3. **指着改，不用重新描述**：成品是跑在 localhost 上的普通 HTML，配合 agent 的浏览器预览（Cursor Browser / Claude Preview / Codex Browser），指着预览里的某个元素说“这个按钮改大一点”，agent 直接改源码——这是网站版很难做到的第二遍编辑循环。
4. **设计系统是“有约束力的合同”，不是建议**：选定系统后，agent 会把一份自包含、版本锁定的副本同步到项目 `_ds/<slug>/`，并在 `_d_meta.json` 里记下绑定；之后每一屏都必须用这套系统的真实 token、字体、间距和组件，不许自创系统外的颜色和样式；多系统并用时由主系统（primary）定整体风格、裁决 token 冲突。
5. **真实素材优先于描述**：内置导入技能可把 Figma `.fig` 文件离线解码（不需要 Figma 账号、API token 或 MCP）、把 GitHub 仓库当设计来源（先用 `gh api` 浏览、只稀疏检出需要的路径）、或直接读现有 HTML/CSS 的真实样式值；README 的实测例子是：一个 Chakra UI Figma Kit 一次导入后得到 **28 个语义分组组件、400+ 精选 token**、指南卡片和一份自带展示页，全部收进一个 `preview.html`。
6. **幻灯片动画能进 PowerPoint**：给元素加 `data-anim` 属性做逐点出现、飞入、沿路径运动等动画，导出 PPTX 时会转成 PowerPoint 原生动画（不是把动画烤成图片）；本地导出靠自带的 gen-pptx CLI（无头 Chromium + Playwright 渲染真实页面，再逐节点翻译成 PptxGenJS 对象）。
7. **内置技能很全**：核心设计、高保真、交互原型、线框、移动端、动画视频、音效、落地页、社媒内容、HTML 邮件、宣传单、三折页、网页调研、数据可视化、地图、3D 物体、水彩插画，以及创建/使用设计系统、导入、导出（独立 HTML、PDF、PPTX、MP4、发往 Figma / Canva、交回 Claude Code）等；还有一套现成脚手架（设备/浏览器/社媒外壳、平移缩放画布、幻灯片/动画/图表/文档/文件/3D 舞台、参数面板等），省得 agent 从零手写基础结构。

**局限（照实说）**：README 建议搭配 **Claude Opus 5.5** 使用以获得最佳效果，模型越弱、设计稿质量越受影响；Artifact 编辑器需要 Node 20+（仪表盘需要 Node 22+）；PPTX 导出需一次性装好 Playwright + Chromium；它是社区重新打包，不是 Anthropic 官方出品，claude.ai/design 的全部能力未必 1:1 复刻（README 原话是“绝大多数能力”）。

## 典型应用场景

1. **给产品快速出三版高保真方案**：如 README 的示例提示——“给冥想 App 的设置页做 3 版高保真方案”，或“用截图里的品牌做一版定价页”，不用先在网站上画、再搬回项目。
2. **把 PRD 直接变成可演示的幻灯片**：如“根据这份 PRD 给工程全员会做 10 页幻灯片”，做完还能在同一对话里说“导出 PPTX”，动画也跟着进 PowerPoint。
3. **把一份 CSV 变成可交互仪表盘**：如“把这份分析 CSV 做成仪表盘，对比最近 28 天和之前 28 天”，数字变了换一份导出、页面自动重算，每个数字都能追溯到数据行。
4. **把现成 UI 套件变成团队设计系统**：把 Figma `.fig`（如 Chakra UI 套件）离线导入成设计系统，之后所有页面都按这套 token 出图，不再每人一套配色。
5. **落地页 + 手机版并排评审**：在 claude-design 画布上把落地页和手机版并排放，边看边改，改完导出一份自包含 HTML 直接发给客户或上线。

## 架构说明

仓库 README 里**没有一张总体的架构图或流程图**（只有目录树示意和 gen-pptx 导出管线示意图），故此处不附图片，以下是按 README「How baoyu-design works」一节核实的文字架构：

```
用户一句话需求（“给冥想 App 做 3 版设置页”）
        │
        ▼
┌─ 入口：skills/baoyu-design/SKILL.md ──────────┐
│  编排整条流程；检测当前 agent 环境             │
└──────────────┬───────────────────────────────┘
               ▼
┌─ 方法论：system-prompt.md ────────────────────┐
│  设计方法与工艺标准（唯一事实来源）             │
│  + references/{claude,cursor,codex}.md 工具映射 │
│    （各环境自己解决提问 / 预览 / 截图 / 校验）  │
└──────────────┬───────────────────────────────┘
               ▼
┌─ 按需加载：built-in-skills/ ──────────────────┐
│  只加载任务需要的专项技能                      │
│  （做幻灯片才加载做幻灯片的，做仪表盘才加载    │
│   仪表盘的；不把全部规则一次性塞进上下文）      │
└──────────────┬───────────────────────────────┘
               ▼
┌─ 脚手架：starter-components/ ─────────────────┐
│  设备 / 浏览器 / 社媒外壳、画布、幻灯片舞台、   │
│  图表 / 文档 / 3D 舞台、参数面板等             │
└──────────────┬───────────────────────────────┘
               ▼
┌─ 产出：designs/<project>/ 自包含 HTML ────────┐
│  本地 localhost 预览 → 指着元素说改哪 →      │
│  agent 直接改源码（可视化第二遍编辑循环）       │
└──────────────┬───────────────────────────────┘
               ▼
        成品（可版本管理、可导出、可交付）
        │
        ├─→ Artifact 路线：四个 skill 各写自己的文件格式，
        │    由 skills/*/scripts/artifact.mjs 起本地编辑器
        │    （open / check / upload / list），人和 agent
        │    在同一份文件上轮流改
        └─→ 导出路线：PPTX 由本地 gen-pptx CLI 在真实
             浏览器里渲染页面、逐节点翻译成原生 PPTX
```

关键架构思想是“**纯 Markdown + 少量脚手架，不设构建步骤、不设运行时**”：工艺规则与环境无关，工具映射按环境分流；生成时只加载需要的技能，保持上下文瘦；成品是普通 HTML 文件，落在自己的仓库里，而不是锁在某个网站的账号里。

## 安装 / 使用方式

```bash
# 推荐：用 skills CLI 安装（自动识别当前 agent）
npx skills add JimLiu/baoyu-design

# 只装当前项目 / 装给所有项目 / 指定 agent
npx skills add JimLiu/baoyu-design -g
npx skills add JimLiu/baoyu-design --agent claude-code  # 或 cursor / codex
npx skills add JimLiu/baoyu-design --skill baoyu-design --skill claude-slides  # 只装其中几个

# 更新
npx skills update baoyu-design
```

使用（装好后用自然语言描述即可，skill 会自动激活；Claude Code 里也可用 `/baoyu-design`，Codex 里用 `$baoyu-design`）：

```
Design 3 hi-fi variations of a settings screen for a meditation app.
Make a 10-slide deck from this PRD for an engineering all-hands.
Turn this analytics CSV into a dashboard that compares the last 28 days with the 28 before.
```

**前提要求**：本地 agent（Cursor / Claude Code / Codex 等）；最佳效果用 Claude Opus 5.5；Node.js（Artifact 编辑器需 Node 20+，仪表盘需 Node 22+）；预览用 `python3 -m http.server 4311 --directory designs` 后打开 `http://localhost:4311/<project>/<file>.html`。

---

*数据核对日期：2026-10-30；星数（5,113）、fork 数（369）、许可证（MIT）、创建时间（2026-06-07）、5 个 skill、20 页示例幻灯片、Chakra 导入实测（28 组件 / 400+ token）、安装命令与示例提示均为当日仓库页面实际核对；2026-10-29 单日 +1,087 star、总量 5,027 为第三方 trending 追踪（Early Signal）实际显示，仅作热度对照。README 中无总体架构图，故本期不附图片，架构以文字说明为准。*

---

## 抖音文案

标题：不用上网站，编辑器里就能出设计稿？

正文：baoyu-design 把 Claude Design 搬进了本地 agent，一句话就能出高保真稿、幻灯片和仪表盘，成品直接落在自己的仓库里。10 月 29 日单日涨了 1000 多 star，源码在 JimLiu/baoyu-design，MIT 开源，免费就能装。

话题标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode #设计工具

（只提供文案，不承诺自动发布到抖音；发布由用户手动操作。）

## YouTube 文案

Title: Design in Your Editor, No Website

Description: baoyu-design brings Claude Design into your local agent — one prompt for hi-fi mockups, slides, and dashboards, with every file landing in your own repo. It gained over 1,000 stars in a single day on October 29. Source: JimLiu/baoyu-design, MIT open source and free to install.

Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode #DesignTools

（只提供文案，不承诺自动发布到 YouTube；发布由用户手动操作。）

## 视频与发布

- X：未发 X
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-10-30）实测，星数会持续增长，请以仓库页面实时数据为准。*
