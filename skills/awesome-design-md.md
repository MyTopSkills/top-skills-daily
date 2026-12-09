# 第 47 期 · awesome-design-md（2026-12-09）

**源码仓库：** https://github.com/VoltAgent/awesome-design-md
**分类：** 设计与 UI
**推荐日期：** 2026-12-09

**一句话定位：** 复制大厂设计，让 AI 照着画——一个 DESIGN.md 文件，就把整套设计语言搬进你的项目。

## 为什么选它

- **12 月 6 日 GitHub 趋势榜第一：** Medium 专栏 "Trending Is Back"（2026-12-06）统计：当日新增约 **1,600 星**，领跑当天趋势榜，称其为 "the design equivalent of a style guide written for agents"（给 agent 写的风格指南）。
- **137,536 星、15,024 forks：** GitHub 仓库页实测（2026-12-09 00:56 UTC）：**137,536 stars、15,024 forks、500 watchers**；建仓 2026-03-31，72 次提交，当前 commit 7bbe41f，0 个 release。
- **三天又涨 2,400 星：** 12 月 6 日 Medium 统计为 135,102 星 → 12 月 9 日实测 137,536 星，热度仍在涨；README 自述 GitHub 全球排名第 150。
- **品类新：** 前 46 期有设计类 skill（第 7 期 baoyu-design、第 8 期 ai-design-skills、第 42 期 apple-design-skill），但这一个不教 agent"怎么设计"，而是直接给它现成的大厂设计语言——134 份从真实网站提炼的 DESIGN.md，复制即用，是"设计系统文档"路线。
- **MIT 协议开源，零工具依赖：** 就是一个 Markdown 文件，不用 Figma 导出、不用 JSON schema、不用装任何工具，任何能读 Markdown 的 AI 编程 agent 或 Google Stitch 都能直接用。

## 详细功能描述

awesome-design-md 解决的问题是：让 AI agent 生成的界面总是"能看但没味道"——颜色随便搭、字体随便选、间距没有章法。它反过来——**把大厂官网的设计语言先提炼成一份纯文本文件，再交给 agent**：每个 DESIGN.md 里写明了这个品牌官网的视觉氛围、配色与语义角色、字体层级、组件样式（按钮、卡片、输入框、导航及各状态）、布局原则、阴影体系、设计禁忌、响应式行为，以及一份现成的 agent 提示词指南；agent 读完就知道页面该长什么样，生成的 UI 能在视觉上与目标品牌保持一致。

- **一句话核心：** "Copy a DESIGN.md into your project, tell your AI agent 'build me a page that looks like this,' and generate high-quality UI that stays visually consistent with the design language."（复制一份 DESIGN.md 进项目，告诉 agent"照这个建个页面"，就能生成与设计语言一致的高质量 UI。）
- **134 份 DESIGN.md：** README 徽章计数 134 份，覆盖 11 个分类：AI 与 LLM 平台（Anthropic、Claude、OpenAI、DeepSeek、Gemini、Midjourney 等）、开发工具与 IDE（Cursor、GitHub、Vercel、Tailwind CSS 等）、后端/数据库/DevOps（Docker、Supabase 等）、生产力与 SaaS（Linear、Notion 等）、设计与创意工具（Figma、Framer、Webflow）、金融科技与加密（Stripe、Coinbase、PayPal、Revolut）、电商与零售（Airbnb、Nike、Shopify、星巴克）、媒体与消费科技（Apple、Spotify、SpaceX、NVIDIA）、企业与咨询（Deloitte、McKinsey、Palantir）、汽车（BMW、法拉利、兰博基尼、特斯拉），另有复古系列 Retro Web（1996 年的 Dell、2001 年的任天堂官网，建 period-accurate 复古界面）。
- **每份 DESIGN.md 的 9 个部分：** ① 视觉主题与氛围（情绪、密度、设计哲学）；② 配色与角色（语义名 + hex 值 + 功能角色）；③ 字体规则（字体家族 + 完整层级表）；④ 组件样式（按钮、卡片、输入框、导航，含各状态）；⑤ 布局原则（间距尺度、网格、留白哲学）；⑥ 深度与层级（阴影系统、表面层级）；⑦ Do's and Don'ts（设计护栏与反模式）；⑧ 响应式行为（断点、触控目标、折叠策略）；⑨ Agent 提示词指南（快速配色参考 + 现成提示词）。
- **每站点附带预览页：** 每个站点除 DESIGN.md 外还有 `preview.html`（色板、字阶、按钮、卡片的可视化目录）与 `preview-dark.html`（深色版同一目录），改之前先看预览，不用猜。
- **格式来源：** 每份文件遵循 Google Stitch 的 DESIGN.md 格式并做了扩展；提取的设计 token 是网站公开可见的 CSS 值，仓库声明不主张任何网站视觉身份的所有权，文件按原样提供。
- **它不会做的事：** 它不生成代码、不接 Figma、不跑构建——它只是一份设计语言说明书，生成页面的活仍由你的 agent（Claude Code、Cursor、Codex、Google Stitch 等）来干；想改某个品牌的配色或 token，可以提 issue 或按 CONTRIBUTING.md 先开 issue 再提 PR。
- **支持的 agent：** 任何能读 Markdown 的 AI 编程 agent，以及 Google Stitch；README 明确写着"Drop it into your project root and any AI coding agent or Google Stitch instantly understands how your UI should look"。

## 典型应用场景

1. **给落地页换一套大厂皮肤：** 想做个像 Stripe 那样的支付页、像 Linear 那样的极简仪表盘？复制对应 DESIGN.md 到项目根目录，对 agent 说一句"照这个建个页面"，颜色、字体、间距一次到位。
2. **统一产品的视觉语言：** 团队多人用 agent 写页面容易各写各的，放一份 DESIGN.md 在仓库根目录当设计宪法，所有人、所有 agent 都按同一套 token 出活。
3. **快速出设计稿 / 原型：** 没有设计师也能先跑起来：挑一个喜欢的品牌文件（比如 Claude 的暖陶土色编辑风、Vercel 的黑白精确风），让 agent 先出一版能看的界面，再慢慢改。
4. **学大厂的设计系统：** 读一份 DESIGN.md 就是读一份真实网站的设计解剖：这个品牌为什么用这个字重、按钮圆角是多少、阴影分几层，比看设计文章直观。
5. **玩复古 Web：** Retro Web 系列的 Dell（1996）、任天堂（2001）DESIGN.md，告诉 agent 建一个"年代准确"的复古界面，做怀旧页、彩蛋页、活动页都合适。

## 架构说明

README 里没有内嵌的独立架构图文件（架构以"9 部分 DESIGN.md + 预览页 + 两步用法"的文字结构呈现）；架构以下述结构转写，核心是 README 自述的"每份文件 9 部分 + 每站 3 文件 + 复制即用"结构，未编造图片链接。案例卡用核实过的 README 真实材料（Stripe 条目描述 + How to Use 两步）。

```
你要的页面（"build me a page that looks like this"）
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ 选一份 DESIGN.md（134 份，11 个分类 + Retro Web 复古系列）          │
│ 例：Stripe（紫色渐变、300 字重优雅风）/ Claude（暖陶土色编辑风）      │
│     Vercel（黑白精确风）/ Dell 1996（复古彩蛋）                    │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ DESIGN.md 的 9 个部分（遵循 Stitch 格式 + 扩展）                     │
│ 视觉氛围 → 配色（语义名 + hex + 角色）→ 字体层级表 → 组件样式          │
│ → 布局原则 → 阴影体系 → Do's and Don'ts → 响应式 → 提示词指南          │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 每站 3 个文件：DESIGN.md（agent 读的）+ preview.html（可视化目录）    │
│ + preview-dark.html（深色版目录）                                   │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 两步用法：① 复制 DESIGN.md 到项目根目录 ② 告诉 agent 照着它建页面       │
│ 任何 AI 编程 agent / Google Stitch 直接读 Markdown，无需工具链        │
└──────────────────────────────────────────────────────────────┘
```

- **三层：** 第一层是"选型层"（134 份按 11 分类挑）；第二层是"内容层"（每份 9 部分设计语言）；第三层是"用法层"（复制 + 一句话，agent 直接生成）。
- **技术栈（README 自述）：** 纯 Markdown 文件 + HTML 预览页；无构建、无依赖、无 Figma、无 JSON schema；设计 token 取自网站公开 CSS 值。
- **信任边界：** 提取的 token 是公开可见 CSS 值的整理，仓库声明不主张任何网站视觉身份的所有权、文件按原样提供；它只给设计语言、不生成代码，页面质量仍取决于你的 agent；改动现有文件须先开 issue 再提 PR（CONTRIBUTING.md 有说明）。

## 安装 / 使用方式

```bash
# 1. 挑一份 DESIGN.md（仓库 design-md/ 目录下按品牌分文件夹）
#    例：Stripe / Claude / Vercel / Linear / Nike / Dell 1996
# 2. 复制到你的项目根目录
cp design-md/stripe/DESIGN.md ./DESIGN.md

# 3. 告诉你的 AI agent：
#    "build me a page that looks like this"
#    （或：用这份 DESIGN.md 给我建一个落地页）

# 先看预览（可选）：打开同目录的 preview.html 看色板、字阶、按钮、卡片
# 深色版：preview-dark.html
# 想要某个网站的 DESIGN.md：到 getdesign.md 申请（含付费定制）
```

- **前置要求：** 任意 AI 编程 agent（Claude Code、Cursor、Codex 等）或 Google Stitch；不需要 Figma、不需要装任何工具。
- **使用步骤：** 在仓库 README 的 Collection 里挑品牌 → 复制该站点的 DESIGN.md 到项目根目录 → 对 agent 说一句"照这个建个页面" → agent 按文件里的 9 部分生成 UI。
- **注意：** DESIGN.md 是设计语言说明书，不是代码；想改 token 或纠错先开 issue 再提 PR（CONTRIBUTING.md 有说明）。

## 源码与相关链接

- 源码仓库：https://github.com/VoltAgent/awesome-design-md
- 作者：VoltAgent
- 出品方：VoltAgent（AI agent 框架团队）
- 许可证：MIT
- 实测参考：GitHub 仓库页 https://github.com/VoltAgent/awesome-design-md（2026-12-09 00:56 UTC：137,536 stars、15,024 forks、500 watchers；建仓 2026-03-31T16:37:01Z；72 commits；当前 commit 7bbe41f；0 个 release；DESIGN.md 计数徽章 134）；近 7 天热度：Medium 专栏 "Trending Is Back"（2026-12-06）：当日新增约 1,600 星、趋势榜第一；星数轨迹：2026-12-06 约 135,102 星（Medium）→ 2026-12-09 实测 137,536 星；状态：持续维护（README 称 GitHub 全球排名第 150）

## 抖音文案

- 标题：大厂设计，一个文件就搬走了
- 正文：awesome-design-md 收了 134 个大厂的 DESIGN.md：颜色、字体、组件全写成纯文本，复制到项目根目录，告诉 AI agent 照着建页面就行。12 月 6 日 GitHub 趋势榜第一，137,536 星，源码在 VoltAgent/awesome-design-md。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #设计系统
- 发布由用户手动操作。

## YouTube 文案

- Title: Steal Big-Brand Design With One File
- Description: awesome-design-md collects 134 DESIGN.md files from real brands — colors, type, components and rules written as plain text. Copy one into your project root and your AI agent builds pages that match. No. 1 on GitHub Trending Dec 6, 137,536 stars. Source: VoltAgent/awesome-design-md.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #DesignSystem
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2130470630017687697)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-09 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-09）实测，星数会持续增长，请以仓库页面实时数据为准。*
