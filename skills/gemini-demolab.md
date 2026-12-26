# 第 64 期 · Gemini DemoLab（2026-12-26）

**源码仓库：** https://github.com/google-gemini/demolab
**分类：** 官方合集与专项
**推荐日期：** 2026-12-26

**一句话定位：** 谷歌 Gemini 团队亲手做、亲手测的 4 个 AI Skill 神器——深度研究、前端设计、滚动视差故事站、研究配图，一条命令装进 Claude Code / Codex / Cursor，昨天刚冲上 GitHub 热榜第 2。

**源码仓库：** https://github.com/google-gemini/demolab
**出品方：** google-gemini（Google Gemini 团队；README 注明不是 Google 官方支持产品）
**分类：** 官方合集与专项
**许可证：** Apache-2.0

## 为什么选它

- **昨天热榜第 2，今天破万星：** GitHub 仓库页实测（2026-12-26）：**10,198 stars**、637 forks；2026-12-25 GitHub 每日热榜第 2（当日约 +560 星，第三方热榜记录），12-24 已是 JavaScript 日榜第 1（+550 星）。
- **出品方是模型团队自己：** README 原话——「skills built and tested by the Gemini team」，是 Gemini 团队做模型演示时自用的技能、提示词和脚本开源版。
- **有盲测数据撑腰：** deep-research 在数百次盲测中九成以上被评委选中；gemini-frontend-design 用户偏好 67% 赢无技能版、75% 赢热门第三方前端技能（均为团队自有评估，README 未公开样本与评判方法）。
- **X 上真火过：** Google DeepMind 的 Philipp Schmid（@_philschmid）2026-11-27 在 X 发布 deep-research，11-29 核查时 277,042 次观看、2,794 赞、3,209 收藏；12-23 又在 X 发布 research-visuals，次日仓库即冲上热榜。本期视频未嵌入 X 录屏（用官方案例数据替代，来源见下）。

## 详细功能描述

仓库里 4 个技能，可单个装也可整包插件装：

- **deep-research：** 把复杂问题拆成 3–5 个不重叠子问题，并行派子智能体各自检索、核对一手来源（不看搜索摘要），最后合成带引用的报告，开头两句总结、冲突点明说。简单查询直接答或最多派 2 个子智能体。
- **gemini-frontend-design：** 按简报设计并搭建精致网站/Web 应用，管首屏形式、版式、配色、字体、定制图像、文案和动效，专治 AI 做站的「模板脸」。
- **nano-banana-parallax：** 用 Gemini Nano Banana 3 的原生透明图 + Node.js/sharp RGBA 流水线，做滚动驱动的 4K 多层 2.5D 视差叙事网站，Playwright 自动做像素对比 QA（版式一致性、主体不遮挡、WCAG 对比度）。此技能需要自备 Gemini API key、按生图计费。
- **research-visuals：** deep-research 的搭档，把核实过的证据变成减法图表、示意图、硬件剖面图、编辑/科学插图和地图（HTML/SVG + Nano Banana 3），表格保持原生。40 个主题盲测中，与 deep-research 搭配在 80 次定向对比里赢 78 次（97.5%）。

核心机制：技能是轻量开放格式，只在任务需要时才加载进 agent，不塞爆每条提示词；每个技能都附团队盲测数据，而不是只给一句「效果很好」。

## 典型应用场景

1. **做行业/竞品研究：** 一句问题丢给 deep-research，子智能体并行查一手来源，回来一份带引用、标冲突的报告。
2. **给产品做官网/落地页：** gemini-frontend-design 按简报出首屏、配色、字体和动效，不再是千篇一律的紫色渐变模板。
3. **做品牌故事页：** nano-banana-parallax 把产品故事做成滚动视差叙事站，图层自动生成、自动验对比度。
4. **写带图的研究报告：** deep-research 查证 + research-visuals 出图表剖面图，数字不被生图改错。
5. **给团队统一手艺：** 四个技能整包装进 Claude Code / Codex / Cursor，全队 agent 同一套研究与设计规范。

## 架构说明

仓库结构（GitHub 实读）：

```
skills/deep-research/           深度研究（SKILL.md 工作流）
skills/gemini-frontend-design/  前端设计
skills/nano-banana-parallax/    视差故事站（含 Node.js + sharp 脚本、Playwright QA）
skills/research-visuals/        研究配图
.claude-plugin/ .codex-plugin/ .cursor-plugin/ .agents/plugins/  各 agent 插件清单
plugin.json                     DemoLab 插件元数据
```

工作流：agent 按任务匹配技能 → 只加载对应 SKILL.md → deep-research 拆题派子智能体并行查一手来源 → research-visuals 把证据路由到最不容易改错数字的工具出图；设计类技能先定简报再生成、最后自动 QA。README 中无架构图或流程图，故不附图片。

## 安装 / 使用方式

- 单个技能（推荐）：`npx skills add google-gemini/demolab --skill deep-research`（其余三个换名字即可；`--list` 可交互挑选）
- Claude Code 整包：`/plugin marketplace add google-gemini/demolab` → `/plugin install demolab@demolab`
- Codex：`codex plugin marketplace add https://github.com/google-gemini/demolab` → `codex plugin add demolab@demolab`
- Cursor：`/add-plugin google-gemini/demolab`；Antigravity：`agy plugin install https://github.com/google-gemini/demolab`
- 注意：nano-banana-parallax 需自备 Gemini API key 并按生图付费；deep-research 需要 agent 支持并行子智能体与检索工具才完整发挥；README 声明这不是 Google 官方支持产品。

## 热度数据来源

- GitHub 仓库页实测（2026-12-26）：google-gemini/demolab 10,198 stars、637 forks、Apache-2.0，创建于 2026-10-20，README 全文实读（4 个技能、盲测数据、安装方式、免责声明）。
- 热榜记录：2026-12-25 GitHub 每日热榜第 2（当日约 +560 星）；12-24 JavaScript 日榜第 1（+550 星，HotRepo 快照）。
- X 讨论：@_philschmid 2026-11-27 发布 deep-research（11-29 核查 277,042 观看 / 2,794 赞 / 3,209 收藏）；2026-12-23 发布 research-visuals。本期视频用官方案例数据，未嵌入 X 录屏。

## 抖音文案
- 标题：谷歌团队的4个技能开源了
- 正文：Gemini DemoLab 是谷歌 Gemini 团队亲手做、亲手测的 4 个 AI Skill：深度研究盲测九成以上被选中，前端设计 67% 赢裸奔版。昨天 GitHub 热榜第 2，今天 10,198 星。源码在 google-gemini/demolab。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Gemini
- 发布由用户手动操作。

## YouTube 文案
- Title: Google's Own 4 AI Skills, Open-Sourced — 10,198 Stars
- Description: Gemini DemoLab is four agent skills built and tested by Google's Gemini team: deep-research (preferred in over 90% of blind tests), frontend design (67% over no skill), parallax story sites and research visuals. #2 on GitHub Trending yesterday. Source: google-gemini/demolab.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Gemini

## 视频与发布

- X：https://x.com/ITopSkills/status/2136630728775422362
- 抖音：由作者手动发布
- YouTube：https://www.youtube.com/watch?v=5VLgWq1PhVw（英文版视频文件不随仓库分发）

*本页内容来自 2026-12-26 的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-26）实测，星数会持续增长，请以仓库页面实时数据为准。第 64 期，2026-10-24 首期起连续 64 天。*
