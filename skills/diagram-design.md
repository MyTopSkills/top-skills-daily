# 第 28 期 · diagram-design（2026-11-20）

**源码仓库：** https://github.com/cathrynlavery/diagram-design
**分类：** 设计与 UI
**推荐日期：** 2026-11-20

**一句话定位：** 一个让 AI agent 画出“能直接发表”的图的技能——一句话描述，得到一个自包含的 HTML + SVG 文件，51 种图表类型，全部按你的品牌配色出图，拒绝 Mermaid 默认风。

## 为什么选它

- **今天登上 GitHub Trending 日榜（2026-11-20 00:56 UTC 实测）：** 当日趋势榜第 9 位，与 Claude-BugHunter、obra/superpowers、cursor/plugins 等同榜。不是旧仓库翻红，是今天正在被全网点开的仓库。
- **星数（GitHub 仓库页实测，2026-11-20 00:57 UTC）：68,630 stars、4,616 forks**；MIT 许可证；建仓 2026-04-16，已提交 473 次；作者 Cathryn Lavery（LittleMight，littlemight.com）。
- **系列新赛道：** 前 27 期覆盖了安全审计、漏洞狩猎、设计、交易、记忆、架构图、调研等方向；这一期是“画图”——不是 UI 界面设计（Hallmark、Impeccable 已讲过），而是架构图、时序图、象限图、甘特图这类技术文档里的图。每个写文档、做分享、画架构的人都绕不开它。
- **一句话说清它的不同：** Mermaid 能画但长得都一样，draw.io / Excalidraw 要手拖半小时，Figma 要学。diagram-design 的解法是：把“品味”写进技能里——一个强调色、1px 细线、4px 网格、没有阴影——agent 按这套审美直接出图，还能自动套上你自己网站的品牌色。

## 详细功能描述

diagram-design 解决的核心问题是：**模型其实懂内容，缺的是品味。** 作者为自己的博客画图时，每次问 Claude 得到的都是一张“通用圆角框框图”，跟网站风格完全不搭；要么花 30 分钟跟 Figma 较劲，要么干脆不画图。这个技能把品味写成规则，让 agent 一句话就交出能直接放进文章、Deck 或文档的图。

- **51 种图表类型，每种三个静态变体（README 实数）：** 架构图、流程图、时序图、状态机、ER/数据模型、时间线、泳道、象限图、雷达图、循环/飞轮、嵌套、树、组织架构、层叠、韦恩图、金字塔/漏斗、柱状图、树图、折线图、甘特图、散点图、部署图、依赖图、UML 类图、故事地图、数据库 Schema、桑基图、鱼骨图、Wardley 地图、看板、用户旅程、瀑布图、架构增量对比、爆炸轴测图（手机拆解、应用栈、AI agent 栈、机械键盘）、轴测平面图（办公室平面、校园、咖啡店）、热力图、服务蓝图、SBGN 生物过程图、需求追溯、事件建模、步骤、单位网格、进度网络等。每种都有 minimal light、minimal dark、full-editorial 三个变体，双击就能在浏览器里打开，无构建步骤、无 JavaScript、无外部图片依赖。
- **品牌 onboarding（一句话接入）：** 对 agent 说 `onboard diagram-design to https://yoursite.com`，它抓取你的首页、提取主色调与字体栈，映射成 paper / ink / muted / accent / link 五个语义 token，展示一份拟应用的 diff，你确认后写入 `references/style-guide.md`，之后每张图都用你的颜色。还会出一份“保真回执”（采样 URL、每个颜色角色、字体来源与兜底），并自动做 WCAG AA 对比度检查——你网站上有在小字号下对比度不过关的颜色，它会提一个调整值并说明原因。默认皮肤是墨黑 + 橘红（白烟纸面、墨黑墨水、深橘强调色，正文对比度过 4.5:1）。多客户用命名 profile + `.diagram-design` 项目标记隔离。
- **旧图一键重画（四种来源）：** draw.io（.drawio / .drawio.xml / 内嵌图的 .drawio.png/.svg，含压缩载荷）、Mermaid（.mmd / .mermaid / Markdown 里的代码块）、Excalidraw（.excalidraw 场景文件）、PlantUML（时序与类图）。重画不是格式转换，是按四个旋钮重新适配：格式（html / svg / png / html+png）、尺寸（doc-inline、doc-wide、slide-16x9、slide-4x3、social-og、social-square、print-a4/a3/letter、fit，尺寸同时改变字号梯度）、细节（faithful ≤24 节点、balanced ≤12、simplified ≤7，按固定降级阶梯删装饰、去重、合并叶簇、压基础设施）、受众（engineer / mixed / executive，只改措辞不改数量：`Auth Service / JWT · RS256 · :8443` → `Auth Service / token check` → `Sign-in`）。每次导入结尾都附一份“保真清单”，写明合并、折叠、丢掉了什么。
- **导出 PNG / SVG：** `/export-diagram path/to/diagram.html`（或 `--svg-only`、`--png-only --scale=3`、`--registry`）；SVG 抽取 `<svg>` 节点并注入 Google Fonts，可直接进 Figma / Illustrator；PNG 经 Playwright 默认 2× 渲染。`--registry` 还能对可追溯块分解模式额外出一份 `<basename>.registry.json` 结构化元数据。
- **设计系统（一句话版，照录 README）：** 一个强调色、每张图 1–2 个焦点元素；三种字体：Instrument Serif（标题与斜体标注）、Geist（节点名）、Geist Mono（端口、URL、字段类型等技术子标签）；1px 细线、无阴影、最大圆角 10px；所有坐标、宽度、间距都能被 4 整除——“这条规则不可协商，正是它让图看起来不像 AI 生成的”。目标信息密度 4/10，“最高质量的动作通常是删除”。
- **语义优先于图形：** 先选行为模式再选图形类型，9 条路由模式覆盖扇入队列与瓶颈、重复阶段槽、非结构化输入转换、成对策略追踪、安全铺路、治理目录、补偿安全层、可追溯块分解、生命周期阶段图；可选动效（none / reveal / step / loop），默认 none、静态无脚本，`prefers-reduced-motion` 下显示完整静态帧。
- **无障碍与自检是内置的：** 每个模板给内联 SVG 配 `role="img"`、可解析的 `aria-labelledby` 与首位 `<title>` / `<desc>`；`python3 skills/diagram-design/scripts/self_check.py <file>` 对生成文件打 OK（加 `--offline` 还会因为 Google Fonts 链接而失败）；仓库 CI 跑皮肤 lint、渲染 lint、几何校验与文档同步校验。
- **装一次，10+ 宿主通用：** Claude Code、Codex、GitHub Copilot、Cursor、Factory Droid、Qoder、Pi、Gemini CLI、Cline、Windsurf、Amp 等。`npx skills add cathrynlavery/diagram-design` 一条命令装全部宿主；Claude Code 还可用插件市场（`/plugin marketplace add` + `/plugin install diagram-design@diagram-design`，记得开 auto-update）。
- **诚实写在 README 里（“When not to use this skill”）：** 活在 Git 里、每个 sprint 都改的图 → 还是 Mermaid；推文或终端里的快速 unicode 图 → wiretext 类技能；列表 → 表格；前后对比 → 表格；只有一个框的“图” → 直接写句子。画之前先问：读者从这张图里学到的，会比一段写好的文字多吗？如果不会，就别画。

## 典型应用场景

1. **给技术文章配架构图：** “画一张我应用的架构图：前端、后端、数据库、Redis 缓存”——agent 选类型、说明计划、交出一个 `.html`，配色跟你的博客一致，直接截图进文章。
2. **给管理层讲季度规划：** “画一张 Q2 项目的影响 vs 投入象限图”——同一张图，受众选 executive，节点措辞自动从 `Auth Service / JWT · RS256` 降级成 `Sign-in`。
3. **把旧文档里的 Mermaid 图翻新：** `/diagram-design:import-mermaid README.md --diagram=all`，或“把这个 Mermaid 重画成给幻灯片用的”——内容不变，版式、字号、配色全按 slide-16x9 重排。
4. **画带 token 刷新的时序图：** “画一段 bearer token 认证、401 后刷新的时序”——用 ALT 组合片段语法，节点、消息、时序一次成型。
5. **多客户咨询/外包：** 每个客户 onboard 一次存成命名 profile，项目里放 `.diagram-design` 标记，同一台机器上并行给不同客户出图、品牌互不串味；出图后 `--registry` 导出结构化元数据进自己的工具链。

## 架构说明

仓库 README 里有完整的 Architecture 树状图（文字版），没有内嵌架构图片（2026-11-20 实测），架构按 README “Architecture” 与 “What loads when” 两节转写，未编造图片链接：

- **渐进式加载（Progressive disclosure）：** 启动时 agent 只看到技能名与描述；请求匹配后才加载 `SKILL.md`；语义、类型、动效参考文档只在相关时才加载。常规请求只读 `SKILL.md` + 恰好一个类型参考，顶多再加 `primitives-core.md`、`layout-budget.md` 两个核心参考——“无论有多少种类型，agent 一次只读你需要的那一种”。
- **技能本体（`skills/diagram-design/`）：** `SKILL.md`（理念、选型指南、检查清单）；`references/` 下约 50 个按需加载的参考文件：`style-guide.md`（颜色与字体的唯一事实来源）、`semantic-patterns.md`（与布局无关的行为模式）、`animation.md`（动效与无障碍契约）、`onboarding.md`（URL 到 token 的流程）、`profiles.md`（命名客户 profile 与项目标记）、`doctor.md`（环境诊断）、`import-drawio/mermaid/excalidraw/plantuml.md`（四种重画流程）、`output-spec.md`（格式 × 尺寸 × 细节档位）、`export.md` / `export-registry.md`、以及每个类型一个 `type-<name>.md`（如 `type-architecture.md`、`type-sequence.md`、`type-exploded.md`），另有 `primitives-core.md`、`layout-budget.md`（4px 网格与每类型预算）、`primitive-annotation/icons/sketchy/terminal.md`。
- **脚本层（`skills/diagram-design/scripts/`）：** `drawio_extract.py` / `mermaid_extract.py` / `excalidraw_extract.py` / `plantuml_extract.py`（四种来源 → 结构化中间表示 IR）；`export_svg.py`、`export_png.py`（Playwright 渲染）；`self_check.py`（已安装输出自检）、`verify_geometry.py`（标签、连接线与端口几何校验）。
- **资产层（`skills/diagram-design/assets/`）：** `index.html`（带 light / dark / full-editorial 标签的实时画廊，51 种类型全可翻）、`icons.html`（图标库浏览器）、`template*.html`（新图脚手架：minimal light / editorial / motion 三种）、`example-<type>.html`（每种类型 3 个变体的已完成示例，另有 `example-sequence-oauth`、`example-policy-trace-animated` 等专项示例）。
- **宿主适配层：** `.claude-plugin/`、`.codex-plugin/`、`.factory-plugin/`、`.qoder-plugin/`、`.agents/plugins/marketplace.json` 各宿主的插件清单；`commands/`（export-diagram、import-*、profile、doctor 七条斜杠命令）；`prompts/`（Pi 用的同名提示模板）。
- **仓库级 CI（`scripts/`）：** `lint-skin.py`（配色、字体、无障碍、单文件安全）、`lint-render.py`（Chromium 渲染后布局检查）、`verify-docs-sync.py`（路由、画廊、README 与类型数量同步）、`verify-geometry.py`、`render-canonical-screenshots.py`（确定性逐类型 PNG 目录渲染）、`build-readme-thumbs.py`（README 缩略图再生）、`verify-sbgn.py`；每个 PR 在 Linux、Windows、macOS 三平台跑全部校验。

```
你一句话描述要的图 ──▶ agent 选类型 + 语义模式 + 尺寸，说明计划
                        │
                        ▼
        只加载需要的参考：SKILL.md + 1 个 type-*.md（+ 核心 primitives / layout-budget）
                        │   品牌已 onboard 时读入 style-guide.md 的 token
                        ▼
        按设计系统出图：1 个强调色 · 1px 细线 · 4px 网格 · 无阴影 · 密度 4/10
                        │
                        ▼
        一个自包含 .html（内联 SVG）：双击打开，可离线，可选系统字体零请求
                        │
                        ▼
        自检：self_check.py 打 OK → 需要时导出 SVG / PNG（Playwright 2×）
```

## 安装 / 使用方式

```bash
# 方式 A — 通用（Claude Code / Cursor / Codex / Copilot / Gemini CLI 等）：
npx skills add cathrynlavery/diagram-design
npx skills update diagram-design   # 之后更新

# 方式 B — Claude Code 插件市场（带斜杠命令与自动更新）：
/plugin marketplace add cathrynlavery/diagram-design
/plugin install diagram-design@diagram-design
# 装完在 /plugin → Marketplaces 里给 diagram-design 打开 Enable auto-update

# 方式 C — Codex：
codex plugin marketplace add cathrynlavery/diagram-design
codex plugin add diagram-design@diagram-design

# 方式 D — Pi：
pi install https://github.com/cathrynlavery/diagram-design

# 上手（装完直接说一句话）：
# > Make me an architecture diagram of my app: frontend, backend, database, Redis cache.
# > I need a quadrant showing Q2 projects by impact vs effort.
# > Onboard diagram-design to https://yoursite.com
# > Redraw this drawio file for my deck.
# > Export this diagram as SVG and PNG.
```

- **先看画廊再动手：** 打开 `skills/diagram-design/assets/index.html`（或在线画廊）翻一遍 51 种类型，知道它能画什么，再提需求。
- **品牌 onboarding 只要 60 秒：** 一句话 onboard 你的网站，确认 diff 后每张图自动用你的配色与字体；多客户时存成命名 profile，项目里放 `.diagram-design` 标记隔离。
- **自检：** `python3 skills/diagram-design/scripts/self_check.py <file>` 打出 `OK` 才算成图；PNG 导出需一次 `pip install playwright && playwright install chromium`。

---

## 源码与相关链接

- 源码仓库：https://github.com/cathrynlavery/diagram-design
- 技能本体：https://github.com/cathrynlavery/diagram-design/tree/main/skills/diagram-design
- 在线画廊（51 种类型实时预览）：https://cathrynlavery.github.io/diagram-design
- 官网：https://diagramdesign.dev
- 更新日志：https://github.com/cathrynlavery/diagram-design/blob/main/CHANGELOG.md
- 许可证：MIT（仓库页实测，2026-11-20）
- 作者：Cathryn Lavery（LittleMight）；图标来自 Tabler Icons（MIT）与 Simple Icons（CC0）

## 抖音文案

- 标题：AI 画的图，终于能直接发了？
- 正文：diagram-design 是个 agent skill，一句话就能画出 51 种编辑级图表，还能自动套上你网站的品牌配色。68,630 星、今天登上 GitHub Trending 日榜，旧的 Mermaid、draw.io 图也能一键重画，源码在 cathrynlavery/diagram-design。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #diagramdesign
- 发布由用户手动操作。

## YouTube 文案

- Title: AI Diagrams You Can Actually Publish
- Description: diagram-design is an agent skill that draws 51 kinds of editorial diagrams as one self-contained HTML + SVG file — in your brand's colors. 68,630 stars on GitHub and on Trending today. It also redraws your old Mermaid and draw.io diagrams. Source: cathrynlavery/diagram-design.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Diagrams #diagramdesign
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2123588642132386208)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-20）实测，星数会持续增长，请以仓库页面实时数据为准。*
