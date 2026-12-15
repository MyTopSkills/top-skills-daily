# 第 52 期 · ai-studio-skill（2026-12-14）

**源码仓库：** https://github.com/scrolltide/ai-studio-skill
**分类：** 设计与 UI
**推荐日期：** 2026-12-14

**一句话定位：** 滚动一下，网页开始演戏——免费 Claude skill，拿 9 个真实成品网站的完整源码打底，做出滚动驱动的电影式页面，还带五点截图验收。

## 为什么选它

- **本周上升榜第 3：** hotskills.dev「Rising agent skills this week」（截至 2026-12-13）把它列为第 3 名，7 天涨幅 **+87.4%**；GitHub 实测（2026-12-14）：**1,332 stars、164 forks**，仓库建于 2026-11-23，才三周。
- **打法不一样：** 多数设计 skill 给你的是规则和提示词；它直接塞给你 **9 个真实上线作品的完整源码**（与 Scrolltide 库 byte-identical），先跑起来、再改成你的——「从成品出发」而不是「从描述出发」。
- **验收环节硬气：** 自带 scrollshot 脚本，在滚动 0/25/50/75/100% 五个点对桌面+手机截图，专门抓「首屏好看、滚下去就崩」的页面。

## 详细功能描述

ai-studio-skill 解决的问题是：让 AI 做落地页，通常得到一份「文档」——区块堆叠、淡入淡出。真正被人转发的页面都有一个**滚动表演的瞬间**：相机随滚动移动、场景分开、路线自己画出来。这个 skill 就是专门做这种页面的。

Claude 用它时的六步流程（README 原文）：

1. **定 brief**：用一句话说清这个页面的「滚动瞬间」。
2. **挑起点**：从免费货架 9 个成品里选滚动瞬间和形态最接近的一个。
3. **先跑起来**：真实源码、素材下载进你的项目，先保证基线能跑。
4. **改成你的**：你的文案、你的配色字体（套 Scrolltide 的 house style）、你的素材。
5. **整页验收**：桌面+手机在 0/25/50/75/100% 五个滚动点截图，报告错误、横向滚动、字体、视频、外链素材问题，并修掉。
6. **交付**：项目、截图、以及上线前要替换的清单。

仓库里有什么：

- **9 个免费成品**（`library/`）：完整源码，与 Scrolltide 库 byte-identical。包括 481 帧滚动电影橱窗（NAÏADE）、六层视差探险站（SELENE）、可拉扯的 WebGL 脸（Otis）、五个电影感 hero 和一个 WebGL 联系页脚。
- **House style**（`house-style.md`）：底色、强调色、字体、形状、动效、滚动长度——**从 317 个已发布作品实测量出来的**，不是拍脑袋定的。
- **滚动模式库**（`patterns/`）：可运行的 vanilla 代码——单一滚动循环、带变速的帧序列电影、分层舞台、自绘路径、横向 reel、文字动效、reveal、视频 hero。
- **验收截图**（`scripts/scrollshot.mjs`）：Node + Playwright；会标记「在两个检查点之间不动了的 pinned 舞台」，让坏掉的滚动场景没法靠一张好首屏蒙混过关。
- **交接提示词**（`handoff.md`）：不想直接写代码时，它把成品完整源码 + 你的品牌打包成提示词，喂给 Lovable、Bolt、v0、Cursor 或 Windsurf。
- **许可证要看清：** skill 的指令、house style、模式和脚本是 MIT；library 成品和它们下载的素材 © Scrolltide——可用于你自己和客户的网站，但**不能当模板再分发**。

## 典型应用场景

1. **产品落地页：** 滚动播一部产品电影，产品卡在停顿点出现（NAÏADE 的 481 帧橱窗就是现成例子）。
2. **赛事/路线页：** 赛道随滚动自己画出来（README 的 trail-running 例子）。
3. **作品集首屏：** 「让我的作品集 hero 别像模板」——巨字配影片、卡片扇开（Visor）。
4. **机构官网：** 一个斜体衬线词 + 余烬感 hero（Fluxora），或者暗色电影 hero（Aurora）。
5. **活动页：** 横向 reel 随滚动滑过去，再加一个 WebGL 网格渐变联系页脚（Drop a Line）。

## 架构说明

README 里没有独立架构图（以 9 个成品拼图 + 六步流程文字呈现）；下面按仓库原文讲清它。

```
你的 brief（一句话说清「滚动瞬间」）
        │  从免费货架挑最接近的成品
        ▼
┌──────────────────────────────────────────────────────────────┐
│ 成品层（library/，9 个真实作品完整源码）                          │
│ NAÏADE 481 帧滚动电影 / SELENE 六层视差 / Otis WebGL 脸 /      │
│ Visor、Fluxora、Aurora、Monsoon、Glacier 五个电影 hero /       │
│ Drop a Line WebGL 页脚；与 Scrolltide 库 byte-identical        │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 规范层（house-style.md + patterns/）                            │
│ 317 个已发布作品实测的底色/强调色/字体/动效/滚动长度；             │
│ 单一滚动循环、帧序列电影、自绘路径、横向 reel 等可运行模式代码     │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 验收层（scripts/scrollshot.mjs，Node + Playwright）             │
│ 0/25/50/75/100% 五点 × 桌面+手机截图；抓 pinned 舞台停摆、      │
│ 横向滚动、字体/视频/外链素材问题，修完再交付                       │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 交付层                                                        │
│ 改好的项目 + 验收截图 + 上线前替换清单；或 handoff.md 打包成      │
│ 给 Lovable / Bolt / v0 / Cursor / Windsurf 的完整源码提示词      │
└──────────────────────────────────────────────────────────────┘
```

- **核心机制：** 不是让模型凭空想象一个滚动效果，而是**从一个已经跑通的成品出发**——先验证基线，再换品牌内容，最后整页滚动验收。滚动效果最容易翻车的地方（中段停摆、手机端错位）被五点截图专门盯着。
- **免费货架与付费库的关系：** 这 9 个是 Scrolltide 库（370+ 模板/区块/组件/UI/着色器）的免费层；Yearly/Lifetime 计划的 Scrolltide MCP 能让 Claude 搜全库并直接拉成品进项目，skill 检测到 MCP 连接时会自动用它。不连 MCP，9 个免费成品也够用。

## 安装 / 使用方式

```bash
# Claude Code，作为插件（推荐）
/plugin marketplace add scrolltide/ai-studio-skill
/plugin install ai-studio@scrolltide

# 或手动：把 skills/scrolltide-ai-studio 复制到 ~/.claude/skills/（全局）
# 或 .claude/skills/（单项目）

# Claude.ai / 桌面端：下载 scrolltide-ai-studio.zip，
# Customize → Skills → Upload a skill（需开启代码执行）

# 验收截图依赖（每项目一次）
npm i -D playwright && npx playwright install chromium
```

- **试一句：**「给日内瓦的制表师做个落地页，滚动时相机从工作台推进入机芯。」或「给我的陶瓷工作室写一个滚动橱窗的 Lovable 提示词。」
- **注意：** 装过其他 Scrolltide skill 的话跳过 marketplace 那一行，几个 skill 共用一个 marketplace。

## 源码与相关链接

- 源码仓库：https://github.com/scrolltide/ai-studio-skill
- 出品方：Scrolltide
- 许可证：skill 指令/house style/模式/脚本 MIT；library 成品与素材 © Scrolltide（可用于自己和客户网站，不可当模板再分发）
- 实测参考：GitHub 仓库（2026-12-14 实测：1,332 stars、164 forks、4 commits、1 release；建仓 2026-11-23T15:23:25Z）；hotskills.dev 本周上升榜第 3、7 天 +87.4%（截至 2026-12-13）

## 抖音文案
- 标题：滚动一下，网页开始演戏
- 正文：ai-studio-skill 是 Scrolltide 的免费 Claude skill，拿 9 个真实成品网站的完整源码打底，做出滚动驱动的电影式页面：相机随滚动动、路线自己画，还带桌面+手机五点截图验收。本周上升榜第 3，7 天涨 87%。源码在 scrolltide/ai-studio-skill。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #网页设计
- 发布由用户手动操作。

## YouTube 文案
- Title: Scroll Once, the Page Starts Performing
- Description: ai-studio-skill by Scrolltide is a free Claude skill for scroll-driven pages: it starts from the complete source of 9 real shipped sites, restyles them in a house style measured from 317 builds, and screenshot-checks the whole scroll on desktop and phone. No. 3 on this week's rising list, up 87% in 7 days. Source: scrolltide/ai-studio-skill.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #WebDesign
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2132283103536390490)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-14 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-14）实测，星数会持续增长，请以仓库页面实时数据为准。*
