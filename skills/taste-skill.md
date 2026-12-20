# 第 57 期 · Taste Skill（2026-12-19）

**源码仓库：** https://github.com/Leonxlnx/taste-skill
**分类：** 设计与 UI
**推荐日期：** 2026-12-19

**一句话定位：** AI 做的站为啥都一个样？给它一份简报和你的素材，它选版式、写文案、再到浏览器里验一遍——网站、作品集、仪表盘都行。

## 为什么选它

- **新：** **v2.6.0 于 2026-12-17 发布**（两天前），新增设计方向工作流（用项目自己的素材 + 浏览器报告对比）、页面结构规则、可单独装的 Taste Copywriting 文案技能、本地预览工具（字体/动效/配色/响应式宽度/交互测试），还带两个离线 demo（Ink Club 印刷对齐、Orbit 桌面日历）。
- **热：** whatstrending.ai 快照（2026-12-18）：**130,376 stars**，2026-12-11 → 12-18 **一周涨 2,389 星**（约 341 星/天），30 天涨 12,659 星，当周涨幅第 4。
- **痛点普遍：** AI 生成的落地页千篇一律——同样的 hero、同样的三栏、同样的紫色渐变。Taste Skill 的打法不是多给几个模板，而是先看你的素材、从 56 种网站方向里选一条、把文案写完、最后在真实浏览器里检查。

## 详细功能描述

Taste Skill 解决的问题是：编码 agent 会写页面，但没有品味——版式套模板、文案像占位符、做完没人验。2.6 版把流程定死：先给任务和材料，再写第一句话，最后才排版。

- **给简报和素材，它选版式写文案：** README 原话——「Give it a brief and your assets. It picks a layout, writes the copy and checks the result in a browser.」做网站、作品集、仪表盘；先判断这活到底要什么（录音室排班要的是能改期的工作台，卖服务的官网是另一回事），再决定设计。
- **风格选择器：** 从 **56 种网站方向 + 20 种仪表盘方向**里按任务和素材抽最多 12 个兼容想法，留约 5 个；考虑桌面版式、手机阅读顺序、导航和动效，后续抽取偏向少用过的版式，避免每次都长一样。
- **Taste Copywriting（可单独装）：** 管标题、导航、按钮、表单、报错文案；设计技能里已内含同一份写作指南。先写第一句话再排版：标题和解释放一起，价格和条款不分家，控件和它改变的结果放一起。
- **本地设计工具（脚本）：** 看素材（图片/字体/视频片段预览、主体裁切框、照片上试标题的 8 种摆法）、从图片取色、按主体色生成渐变、按钮单独试（宽度/按压动效）、字标绘制、本地预览字体/动效/配色/响应式。脚本需 **Node 22+ 与 Chrome/Edge/Chromium**；只检查可信的本地项目，含私人信息的页面截图别外传（README 安全提示）。
- **v2.6 发布示例：** Tracewell（慢请求问答 + 折纸玻璃图）、Rimshot（鼓机 + 橙色波形）、Late Rally（乒乓球之夜手绘海报）、Haus August（阿尔卑斯民宿）四个示例站，含手机版式。

## 典型应用场景

1. **活动订场页：** README 示例提示词——「Use Taste Skill to build a site for our Friday table tennis night in Manchester. Show first-timers when to come and what to bring. Make it easy to book from a phone. Use the poster I attached.」给海报、给需求，手机上能订。
2. **公司官网：** 不套通用落地页模板，按你自己的素材和业务选方向、写文案。
3. **个人作品集：** 风格选择器按作品类型抽方向，照片裁切先标主体再排版。
4. **运营仪表盘：** 20 种仪表盘方向，任务面 + 证据放一起，而不是装饰性大卡片。
5. **只改文案：** 单独装 Taste Copywriting，标题、导航、按钮、表单、报错一起管，不用装整套设计技能。

## 架构说明

README 没有独立架构图图片（顶部是四个 v2.6 示例站截图）；下面按仓库原文讲清它。

```
简报 + 你的素材（图片/字体/视频/海报）
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ 判断层（SKILL.md + 写作指南）                                  │
│ 这活要什么 → 先写第一句话 → 风格选择器抽方向（56+20）          │
│ 看素材：主体裁切 / 取色 / 字体实样                             │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 制作与验证层（本地脚本，Node 22+ + Chrome）                    │
│ 排版 + 文案 → 浏览器里检查（桌面/手机/对比度/交互）            │
│ 本地工具：配色 / 渐变 / 按钮 / 字标 / 预览                     │
└──────────────────────────────────────────────────────────────┘
```

- **核心机制：** 不是模板库，而是「判断 → 选方向 → 写文案 → 浏览器验证」的闭环；方向从 76 种里按任务抽、且越用越避开重复，所以不同项目长得不一样。
- **两个技能：** `design-taste-frontend`（设计，含写作指南）与 `taste-copywriting`（纯文案）；旧的专项技能已搬到独立仓库、安装名不变。

## 安装 / 使用方式

```bash
npx skills add Leonxlnx/taste-skill --skill design-taste-frontend
```

- 只装文案：`--skill taste-copywriting`。
- Claude Code 插件：`/plugin marketplace add Leonxlnx/taste-skill` 后 `/plugin install taste-skill@taste-skill`。
- Codex 插件：`codex plugin marketplace add Leonxlnx/taste-skill` 后 `codex plugin add taste-skill@taste-skill`，新开会话生效。
- 不想装：v2.6.0 Release 有设计技能 ZIP、文案 ZIP、两个 demo ZIP，解压指给 agent 的 SKILL.md 即可，无需账号/API key。

## 热度数据来源

- whatstrending.ai（2026-12-18 快照）：Leonxlnx/taste-skill 130,376 stars，2026-12-11 → 12-18 +2,389 星（341 星/天），30 天 +12,659 星。
- GitHub README 实读（2026-12-19）：v2.6 功能、安装命令、示例提示词、56+20 方向数、Node 22+/Chrome 要求、MIT 许可证；v2.6.0 发布于 2026-12-17。



## 抖音文案
- 标题：AI做的站，为啥都一个样？
- 正文：Taste Skill 2.6 治 AI 落地页的模板脸：给简报和素材，它从 56 种网站方向里选版式、写文案、再到浏览器里验一遍。12 月 17 日刚发新版，130,376 星，一周涨 2,389 星。源码在 Leonxlnx/taste-skill。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #网页设计
- 发布由用户手动操作。


## YouTube 文案
- Title: Why Do AI Sites All Look Alike?
- Description: Taste Skill 2.6 by Leonxlnx cures the template look of AI-built sites: give it a brief and your assets, it picks a layout from 56 website directions, writes the copy, and checks the result in a real browser — websites, portfolios and dashboards. v2.6 shipped Dec 17, 130,376 stars, +2,389 in a week. Source: Leonxlnx/taste-skill.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #WebDesign

## 视频与发布

- X：https://x.com/ITopSkills/status/2134458601771253869
- 抖音：由作者手动发布（视频文件不随仓库分发）
- YouTube：https://www.youtube.com/watch?v=NF9bl74dzOM

*本页内容来自 2026-12-19 的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-19）实测，星数会持续增长，请以仓库页面实时数据为准。*
