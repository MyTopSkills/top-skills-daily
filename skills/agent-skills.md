# 第 59 期 · agent-skills（2026-12-21）

**源码仓库：** https://github.com/addyosmani/agent-skills
**分类：** 编程提效与方法论
**推荐日期：** 2026-12-21

**一句话定位：** AI 写代码为啥总翻车？Addy Osmani 把资深工程师的全流程纪律装成 26 个技能：定义→计划→构建→验证→审查→发布，每一步都有验证门槛，没证据不算完成。

## 为什么选它

- **热：** GitHub API 实测（2026-12-21）：**125,937 stars**、13,129 forks；whatstrending.ai 快照（2026-12-21）：2026-12-14 → 12-21 **一周涨 1,348 星**（193 星/天），30 天涨 6,537 星，技能类仓库周涨幅第 5——前 4 名（Taste Skill、Humanizer、last30days、ffmpeg-skill）均已推荐过，这是本周未推荐过的涨幅最高者。
- **新：** 最新提交 2026-12-19，插件版本 bump 到 **0.6.20**，仍在高频迭代（a11y、evals、约束驱动开发等修复连发）。
- **痛点普遍：** README 原话——AI 编码 agent 默认走最短路径，跳过规格、测试、安全审查和让软件可靠的那些实践。这套技能把「什么时候写规格、测什么、怎么审查、什么时候发布」编码成 agent 必须走的流程。

## 详细功能描述

agent-skills 是「Production-grade engineering skills for AI coding agents」：26 个技能（25 个生命周期技能 + 1 个元技能 using-agent-skills）+ 10 条斜杠命令 + 5 个专家 persona + 7 份参考清单，技能是纯 Markdown，Claude Code、Cursor、Codex、Copilot、Gemini CLI 等 70+ agent 可装。

- **10 条命令对全生命周期：** `/spec`（先规格后代码）、`/plan`（小而原子的任务）、`/build`（一次一个切片）、`/test`（测试即证明）、`/constraints`（质量标准定一次、全程执行）、`/review`（合并前审查）、`/webperf`（先测量再优化）、`/a11y`（无障碍审计）、`/code-simplify`（清晰胜过聪明）、`/ship`（更快即更安全）。
- **`/build auto`：** 规格定好后，一次批准计划，它自治跑完所有任务——去掉的是任务之间的人工 stepping，不是验证：每个任务仍 TDD、单独提交，遇失败或高风险步骤暂停。
- **每个技能的结构：** frontmatter（name + description 含触发条件）→ Overview → When to Use → Process（分步流程）→ Rationalizations（借口+反驳表）→ Red Flags → Verification（证据要求）。设计原则：流程而非散文、反借口、验证不可谈判（「看起来对」永远不够）、渐进披露省 token。
- **自动触发：** 设计 API 自动触发 api-and-interface-design、做 UI 触发 frontend-ui-engineering，不必手动喊技能名。
- **代表技能：** interview-me（一次一问，问到约 95% 把握）、spec-driven-development（先写 PRD）、constraint-driven-development（写 CONSTRAINTS.md，抓 agent 为变绿而静默检查/跳测试）、doubt-driven-development（每个非平凡决定做对抗式复核）、code-review-and-quality（五轴审查、约 100 行变更粒度）、security-and-hardening（OWASP Top 10）、performance-optimization（Core Web Vitals 先行）。
- **Google 工程文化打底：** 概念来自《Software Engineering at Google》与 Google 工程实践指南——Hyrum 定律、Beyonce 规则与测试金字塔、变更粒度与审查速度规范、Chesterton 之栅、主干开发、Shift Left 与功能开关。

## 典型应用场景

1. **新功能开工：** 先 `/spec` 写 PRD（目标、命令、结构、代码风格、测试、边界），再 `/plan` 拆小任务，避免 agent 一上来就写一大坨。
2. **赶进度又怕失控：** `/build auto` 批准一次计划后自治执行，每任务 TDD + 单独提交，失败自动暂停。
3. **修 bug：** debugging-and-error-recovery 五步分诊——复现、定位、缩小、修复、加护栏。
4. **合并前把关：** `/review` 五轴审查 + security-auditor / test-engineer 等 persona 专项复核。
5. **上线前：** `/webperf` + `/a11y` 审计，再 `/ship` 走发布清单、功能开关与回滚预案。

## 架构说明

README 里有 ASCII 流程图（DEFINE→PLAN→BUILD→VERIFY→REVIEW→SHIP 六阶段与命令对应）和技能结构图；无独立图片架构图（顶部是作者站点的配图）。下面按仓库原文讲清它。

```
        DEFINE       PLAN        BUILD       VERIFY      REVIEW       SHIP
        Idea    ───▶ Spec   ───▶ Code   ───▶ Test   ───▶  QA    ───▶  Go
        Refine       PRD         Impl        Debug       Gate        Live
        /spec        /plan       /build      /test       /review     /ship
```

- **共享核心：** `skills/`（26 个可移植 SKILL.md 工作流）+ `agents/`（5 个 persona）+ `references/`（7 份清单），整仓安装时一并带上。
- **各宿主适配层：** Claude Code（`.claude/commands/` 10 条命令 + 插件市场 + hooks）、Gemini CLI（TOML 命令）、Antigravity、Codex（`.codex-plugin/`，直接读 `skills/`）、Copilot CLI 等；没有适配目录的工具把共享 `skills/` 拷进自己的原生位置。
- **贡献者工具链：** `scripts/`、`evals/`（26 个路由评测用例）、CI 工作流做校验。

## 安装 / 使用方式

```bash
npx skills add addyosmani/agent-skills            # 一条命令装全部 26 个技能（70+ agent）
npx skills add addyosmani/agent-skills --list     # 先浏览再装
```

- Claude Code 插件市场：`/plugin marketplace add addyosmani/agent-skills` → `/plugin install agent-skills@addy-agent-skills`（与内置命令重名时用 `/agent-skills:review`）。
- Codex：`codex plugin marketplace add addyosmani/agent-skills` → `codex plugin add agent-skills@agent-skills`，对话里用 `@spec-driven-development` 调用。
- 只装单个：`npx skills add addyosmani/agent-skills --skill code-review-and-quality`。

## 热度数据来源

- GitHub API 实测（2026-12-21）：addyosmani/agent-skills 125,937 stars、13,129 forks、MIT，创建于 2026-02-15，最新提交 2026-12-19（0.6.20）。
- whatstrending.ai（2026-12-21 快照）：2026-12-14 → 12-21 +1,348 星（193 星/天），30 天 +6,537 星，技能类周涨幅第 5。
- GitHub README 实读（2026-12-21）：26 技能/10 命令/5 persona/7 清单、/build auto、技能结构与设计原则、安装方式。

## 抖音文案
- 标题：AI写代码，为啥总翻车？
- 正文：agent-skills 是 Addy Osmani 的生产级工程技能包：26 个技能管定义到发布全流程，每步有验证门槛，还有一张「借口反驳表」。125,937 星，一周涨 1,348 星，一条命令装进 70+ agent。源码在 addyosmani/agent-skills。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #编程提效
- 发布由用户手动操作。

## YouTube 文案
- Title: Why Does AI Code Keep Breaking?
- Description: agent-skills by Addy Osmani installs senior-engineer discipline into your coding agent: 26 skills across define, plan, build, verify, review and ship — every step gated on evidence. 125,937 stars, +1,348 in a week, one command for 70+ agents. Source: addyosmani/agent-skills.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Coding

## 视频与发布

- X：https://x.com/ITopSkills/status/2134819117769318738
- 抖音：由作者手动发布
- YouTube：https://www.youtube.com/watch?v=Wcy4is4qrBg（视频文件不随仓库分发）

*本页内容来自 2026-12-21 的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-21）实测，星数会持续增长，请以仓库页面实时数据为准。*
