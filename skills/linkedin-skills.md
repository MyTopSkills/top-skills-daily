# 第 67 期 · LinkedIn Skills（2026-12-29）

**源码仓库：** https://github.com/sergebulaev/linkedin-skills
**分类：** 其他
**推荐日期：** 2026-12-29

**一句话定位：** 12 个 AI 技能帮你把领英运营起来——写帖、写评论、去 AI 味、排一周计划，先访谈存你的真实故事，发布前必须你点头；一周涨约 2,150 星，总星数 8,937。
**出品方：** Serge Bulaev / Creative Content Crafts
**分类：** 其他
**许可证：** MIT

## 为什么选它

- **热度快速上升：** GitHub 仓库页实测（2026-12-29）：**8,937 stars**、1,201 forks，创建于 2026-04-14；upstar 记录最近一周约 **+2,150 星**（12-27 单日 +891、12-28 +520），12-27 冲到 Agent skills 榜第 3、Claude Code 榜第 8（upstar 2026-12-28 数据）。
- **不是新仓、是老仓爆涨：** 4 月建仓、80 个 release，最新 v1.1.33 于 12 月下旬发布；圣诞假期冲上 GitHub 趋势榜后一周翻倍式涨星（stringers.io 2026-12-27 记录：12-26 全语言日榜第 10）。
- **机制有真东西：** 不是一页提示词——先访谈建 Story Bank、20 种钩子公式、发前审计、去 AI 味、从你的修改里学规则（rubric），且默认只出草稿、你批准才发。
- **X 无相关火热讨论：** 本期查了 X 相关提及，stringers.io 记录提及帖最高约 30 赞、无大帖推动；视频与小红书用 README 官方案例/机制，未嵌入 X 录屏，如实记录。

## 详细功能描述

装进 Claude Code / Codex 后，直接用大白话派活，合适的技能自动激活。12 个技能：

- **Post Writer（写帖）：** 20 种 2026 钩子公式，一次给 2–3 个不同角度的开头选；缺你的观点就标 `[MY TAKE]`、不替你编，引用原话一字不改；支持语音备忘转帖、与你合写模式。
- **Comment Drafter / Reply Handler（评论与回复）：** 给帖子链接起草评论；整串评论一键扫完、低价值过滤、批量起草回复，正确处理领英两级回复折叠。
- **Post Audit + Humanizer（审计与去 AI 味）：** 发前按 2026 算法规则与 AI 痕迹查稿；去 AI 味查词汇密度、套路句式，附 5 个检测器并行对比——README 明说不保证骗过检测器。
- **Hook Extractor（拆钩子）：** 把爆款帖的钩子公式拆成可填的模板。
- **Content Planner（排计划）：** 7 天内容计划：每天主题、形式、钩子、发布时间、评论目标；有创始人版（Conviction / Building in public / The math / Proof）。
- **Profile Optimizer（改主页）：** 重写标题、About、Featured、Experience，按转化来。
- **Engagement Monitor（盯互动）：** 跟踪评论串作者回复、6–24 小时窗口起草跟进；把点赞/评论者按客户匹配度分组。
- **Employee Advocacy（团队推广）：** 14 天上线计划、发布节奏、品牌治理、ROI 跟踪。
- **Repurposer（改帖）：** 推文/视频/博客改成领英原生帖：重做钩子、扩到 900–1,300 字甜区、链接挪到第一条评论。
- **Interviewer（访谈）：** 采访你并把答案存进 Story Bank（经历、带真实数字的凭证、转折点、立场），其他技能都读它，草稿不再中途向你要数字。

核心机制：访谈存故事库 → 按你的语气起草（缺观点标出不编造）→ 去 AI 味 + 审计 → **你批准才发布**（默认只给草稿复制粘贴）→ 从你的修改里学规则（rubric 只在你明确点头后写入）。可选层：Apify 读领英数据、Publora 自动发布、Pixfaro 生成配图，均需自备账号/Key，不接也能用草稿模式。

**诚实边界：** 默认不自动发帖；去 AI 味不保证过检测器；Claude 插件路线需要付费 Claude 计划并开启代码执行；可选读数/发布/配图层涉及第三方服务费用（Apify/Publora/Pixfaro 各有免费档）。

## 典型应用场景

1. **创始人获客：** 创始人版角度库 + 7 天计划，面向投资人/客户/招聘的小圈子建立信任。
2. **求职者经营主页：** Profile Optimizer 改主页 + 每周稳定发帖，被猎头看见。
3. **B2B 销售：** 评论大客户帖子、盯互动者分组，把评论区变成线索池。
4. **内容创作者：** 把推文/视频/博客一键改成领英帖，钩子与字数自动适配。
5. **团队品牌：** Employee Advocacy 让全队按同一节奏发、品牌不跑偏。

## 架构说明

README 无单独架构图文件，文字版流程（仓库实读）：

```
访谈 → Story Bank（真实故事/数字/立场，存本地 linkedin-memory/）
→ 12 个技能按语气规则起草（缺观点标 [MY TAKE] 不编造）
→ Humanizer 去 AI 味 + Post Audit 发前审计
→ 你批准 → 草稿复制粘贴（默认）或 Publora 发布（可选）
→ 从你的修改学 rubric（你点头才写入）
```

仓库结构（GitHub 实读）：

```
skills/          12 个技能（各一个 SKILL.md）
.claude/skills/  Claude Code 镜像（符号链接）
references/      语气规则、钩子公式、创始人角度库等
lib/ scripts/    Python 工具（URL 解析、Apify/Publora/Pixfaro 客户端、自检）
evals/ tests/    评测与测试
```

## 安装 / 使用方式

- 通用（Claude Code / Codex / Cursor 等读 SKILL.md 的 agent）：`npx skills add sergebulaev/linkedin-skills`
- Claude Code：`/plugin marketplace add sergebulaev/linkedin-skills` → `/plugin install linkedin-skills@linkedin-skills`
- Codex CLI：`codex plugin marketplace add sergebulaev/linkedin-skills` → `codex plugin add linkedin-skills@linkedin-skills`
- 然后直接说：「帮我写一篇领英帖，讲 AI 代理为什么在取代传统代理」或「给我排一个 7 天领英内容计划，我是 B2B SaaS 创始人」。

## 热度数据来源

- GitHub 仓库页实测（2026-12-29）：sergebulaev/linkedin-skills 8,937 stars、1,201 forks、MIT，创建于 2026-04-14，README 全文实读。
- 涨势：upstar 2026-12-28 记录一周 +2,150 星、12-27 单日 +891、12-28 +520、Agent skills 榜第 3；stringers.io 2026-12-27 记录 12-26 GitHub 全语言日榜第 10。
- X 讨论：无火热原帖（提及最高约 30 赞，stringers.io 记录），本期用官方案例，如实记录『X 无相关火热讨论』。

## 抖音文案
- 标题：12个技能替你运营领英
- 正文：LinkedIn Skills 是个运营领英的 AI Skill 包：12 个技能写帖、写评论、去 AI 味、排一周计划，先访谈存你的真实故事，发布前必须你点头。一周涨约 2,150 星，总星数 8,937。源码在 sergebulaev/linkedin-skills。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #领英运营

## YouTube 文案
- Title: 12 AI Skills Run Your LinkedIn — 2,150 Stars in a Week
- Description: LinkedIn Skills packs 12 Claude Code and Codex skills that draft posts, comments and replies in your voice, strip AI tells, and wait for your approval before publishing. It gained about 2,150 stars in a week to reach 8,937. Source: sergebulaev/linkedin-skills.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #LinkedIn

## 视频与发布

- X：https://x.com/ITopSkills/status/2137717252359377253
- 抖音：由作者手动发布
- YouTube：https://www.youtube.com/watch?v=UGnb9gG2p6s（英文版视频文件不随仓库分发）

*本页内容来自 2026-12-29 的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-29）实测，星数会持续增长，请以仓库页面实时数据为准。第 67 期，2026-10-24 首期起连续 67 天。*
