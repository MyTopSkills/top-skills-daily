# 第 15 期 · mattpocock/skills（2026-11-07）

**源码仓库：** https://github.com/mattpocock/skills
**分类：** 编程提效与方法论
**推荐日期：** 2026-11-07

**一句话定位：** 知名 TypeScript 教育者 Matt Pocock 亲用的 `.agents` 目录公开版：一套“给真工程师用的技能包”，先拷问需求、再写测试、最后审架构，让 Claude Code / Codex 等 coding agent 按真工程的规矩干活，而不是 vibe coding。

## 为什么选它

- **本周 GitHub 最热的技能仓库**：2026-11-07 仓库页面实测已达 **316,714 stars、26,495 forks**；第三方追踪 reporadar 记录它过去 7 天新增 **+9,241 星**；11 月 4 日它是 GitHub 当日最热仓库（311,419 星），11 月 6 日单日新增 +2,071 星、日榜第 3。
- **star 数已超过 React**：10 月 13 日它约 289K 星、当时已超 React（约 251K 星）；11 月 1 日 307,711 星（单日 +876），11 月 7 日 316,714 星，一周涨了约 9,000 星，仍在爬坡。
- **skills.sh 安装量同样惊人**：11 月 6 日数据，单个技能 `improve-codebase-architecture` 就有 1,206,178 次安装，`systematic-debugging` 315,685 次安装；`grill-me` 在 10 月 13 日时已有约 130 万次安装。
- **社区实测与讨论不断**：本周多家媒体与评测跟进（AI Parabellum 10 月 31 日动手实测、notatechguy 11 月 1 日报道登顶日榜、Medium 专文梳理本周 skill 变化），不是只有 star 数字的冷门仓库。
- **数据来源与日期**：星数、fork 数（26,495）、关注数（1,632）、创建时间（2026-02-03）、提交数（553）、发布数（10）、许可证均为 2026-11-07 GitHub 仓库页面实测；7 天增量 +9,241 星引自 reporadar，单日 +2,071 星与日榜第 3 引自 git-homed（2026-11-06），11 月 4 日 311,419 星引自 smartotics AI Daily，11 月 1 日 307,711 星与单日 +876 引自 notatechguy；skills.sh 安装量引自 appsgit（2026-11-06 数据）与 YouTube 实测视频（2026-10-13 数据）。

## 详细功能描述

mattpocock/skills 不是一个技能，而是 **27 个小技能的合集**，分两大组：Engineering（写代码用的，11 个用户触发 + 9 个模型触发）和 Productivity（通用工作流，5 个用户触发 + 2 个模型触发）。README 的立意很直白：GSD、BMAD、Spec-Kit 这类重流程框架“接管了过程、也拿走了控制权”；这套技能反其道而行之——**小、易改、可组合、任何模型都能用**，把几十年工程经验浓缩成可重复的习惯。作者在 README 里先点出 agent 的四个常见翻车模式，再各给一套解法：

**1. 翻车模式 #1：agent 没做出你要的东西 → 先拷问（grill-me）**

README 引用《程序员修炼之道》：“没有人确切知道自己想要什么。”最常见的失败就是需求没对齐。解法是 **grilling session**：让 agent 在动手前一轮一轮追问你，直到设计树的每个分支都定下来。

- `/grill-me`（非代码场景也可用）：无情追问一个计划或设计，每轮给推荐答案，确认前不写任何文件；
- `/grill-with-docs`：同样追问，但额外帮你建项目的领域模型（domain model），把术语收进 `GLOSSARY.md`、把难解释的决定写成 ADR；
- 背后的公共原语是 `/grilling`，`triage`、`wayfinder`、`improve-codebase-architecture` 都复用它。

**2. 翻车模式 #2：agent 太啰嗦 → 建一套共享语言**

agent 刚进项目不懂行话，就用 20 个词说 1 个词的事。解法是 **GLOSSARY.md 共享术语表**：README 给了一个真实例子——BEFORE：“There's a problem when a lesson inside a section of a course is made 'real'（获得文件系统位置）”，AFTER：“There's a problem with the materialization cascade”。一句话说清，之后每次会话都受益：命名一致、代码库对 agent 更易导航、思考用的 token 也更少。

**3. 翻车模式 #3：代码跑不通 → 上反馈回路（TDD + 查 bug）**

对齐了需求，agent 仍可能产出烂代码，根子是没有运行反馈。解法是常规的反馈回路三件套：静态类型、浏览器访问、自动化测试。

- `/tdd`：红-绿-重构循环，一次只做一个垂直切片（vertical slice），先写失败测试、再让它变绿；
- `/diagnosing-bugs`：有纪律的查 bug 循环，按阶段设门：先让 bug 可复现（变红）→ 最小化 → 假设 → 插桩验证 → 修 → 回归测试；
- `/code-review`：两个并行子 agent 从两个轴审 diff——是否合乎仓库规范（加 Fowler 坏味道基线）、是否忠实实现了原始 issue/spec；
- `/pr`：规定 PR 正文的形状——最小可视化摘要、改动前后的证据、合并风险判断（单向门还是双向门、影响半径）。

**4. 翻车模式 #4：越写越成一团泥 → 天天在乎架构**

agent 让写代码变快，也让软件熵增变快。解法是把“在乎设计”做进每一层：

- `/improve-codebase-architecture`：扫描代码库找“加深模块”的机会，以可视化 HTML 报告呈现候选项，再逐个 grill 决定做不做；README 建议每隔几天跑一次，并提醒它只是调查、不是救援——老代码库它能找到真问题，但不会替你解开那团泥；
- `/to-spec`：先问清你动了哪些模块，再把当前对话变成一份 spec 发到 issue tracker；
- `/to-tickets`：把计划/spec/对话切成一组 tracer-bullet 票据，每张票声明阻塞边，可写本地文件或建真实 tracker 链接；
- `/implement` 与 `/implement-spec`：按票据驱动实现，在约定好的接缝处跑 `/tdd`，收尾跑 `/code-review`；后者把整个 spec 当任务图，用多个实现子 agent 并行处理就绪前沿；
- `/wayfinder`：超过一个会话装不下的大活，先画一张决策票据地图，逐个解决直到路线清晰；
- `/retro`：会话结束后建议改进 agent 环境（导航、自动检查、编码规范、steering 文件、工具），最严重的先说。

**5. Productivity 组：不只写代码**

- `/handoff`：把当前对话压缩成交接文档，让另一个 agent 接着干；
- `/teach`：用当前目录当有状态的教学工作区，分多次会话教你新技能或概念；
- `/to-questionnaire`：把你一个人答不上来的决定变成一份 Markdown 问卷，发给能拍板的人异步填；
- `/wait-what`：消息没说明白时立刻触发，agent 用你 `GLOSSARY.md` 里的词汇、用大白话重新讲一遍；
- `/ask-matt`：路由器，帮你问“眼下这个情况该用哪个技能/流程”；
- `/wizard`：生成交互式 bash 向导，带人一步步走完只有人能做的事（配基础设施、配凭证、走不熟的第三方控制台、做一次性迁移）。

**6. 两类触发方式**：用户触发（user-invoked）的技能只有你敲命令时才跑，负责编排；模型触发（model-invoked）的技能你或 agent 都能调，装的是可复用的纪律。用户触发的技能可以调模型触发的技能，但绝不调另一个用户触发的技能。

**照实说的局限**：AI Parabellum 10 月 31 日的动手实测（Claude Code v2.1.312 + skills v1.3.2，小项目、单次运行）发现，技能并没有比裸 Claude Code 写出更正确的代码，反而更慢、更贵；最有用的是 `/grill-me`，前提是你真的读它的答案而不是全盘接受。README 自己也没有基准测试或第三方审计来证明省了多少时间——star 数反映的是关注度，不是效果保证。

## 典型应用场景

1. **需求还模糊，别急着写代码**：先 `/grill-me 我要加团队账号`，让 agent 一轮轮追问、每轮给推荐答案，等设计树的每个分支都定下来再动手，避免做完发现“根本不是我要的”。
2. **新项目立规矩**：`/grill-with-docs` 一边追问一边建 `GLOSSARY.md` 和 ADR，之后 agent 说话、命名、导航都贴着你的术语走，越用越省 token。
3. **难缠的 bug**：`/diagnosing-bugs` 先复现、再最小化、再假设验证，修完必须有回归测试兜底，而不是让 agent 瞎猜着改。
4. **老代码定期体检**：每隔几天跑 `/improve-codebase-architecture`，看 HTML 报告挑一两个“加深模块”的机会动手，防止 agent 越写越成一团泥。
5. **大活拆小、并行干**：`/to-spec` 出 spec → `/to-tickets` 切成带阻塞边的票据 → `/implement-spec` 多个子 agent 并行实现，收尾自动跑 `/code-review`。

## 架构说明

仓库 README 里**没有传统意义的架构图**（顶部只有一张 skills.sh 徽章图；因没有可核实的图片直链指向架构图，本期不附架构图，以下用文字讲清架构）：

```
你的任务 / 一句话需求
        │
        ▼
┌─ 路由层：/ask-matt ─────────────────────────────────┐
│  问“眼下该用哪个技能”，路由到对应的用户触发技能       │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ 编排层：用户触发技能（只你敲命令才跑）──────────────┐
│  grill-me / grill-with-docs / to-spec / to-tickets /  │
│  implement / implement-spec / wayfinder / triage /    │
│  improve-codebase-architecture / retro / handoff /    │
│  teach / to-questionnaire / wait-what / setup          │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ 纪律层：模型触发技能（你或 agent 都能调）────────────┐
│  grilling（追问原语）/ tdd / diagnosing-bugs /        │
│  domain-modeling / codebase-design / code-review /     │
│  pr / prototype / research / wizard /                  │
│  writing-for-agents                                    │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ 共享上下文层 ───────────────────────────────────────┐
│  GLOSSARY.md（共享术语）/ ADR（架构决策记录）/         │
│  PRODUCT.md / issue tracker（票据与阻塞边）            │
└──────────────┬───────────────────────────────────────┘
               ▼
┌─ 反馈回路层 ─────────────────────────────────────────┐
│  静态类型 + 浏览器访问 + 自动化测试（红-绿-重构）；     │
│  /code-review 双轴审 diff；/retro 复盘改进环境         │
└────────────────────────────────────────────────────┘
```

关键思想是“**小技能 + 可组合 + 先对齐再动手**”：不靠一个重框架接管流程，而是把工程习惯拆成 27 个小文件（每个技能一个 `SKILL.md`，带 YAML frontmatter 声明何时自动触发）；用户触发的技能负责编排、模型触发的技能装纪律、共享术语表让 agent 越用越懂你的项目；反馈回路（类型、测试、评审）保证 agent 不是在盲写。

## 案例：第三方实测——/grill-me 真问了 20 个问题（AI Parabellum，2026-10-31）

AI Parabellum 用 Claude Code v2.1.312 + skills v1.3.2，在一个小商店项目上实测了最热门的几个技能（单次运行、Sonnet 模型）：

- `/grill-me`：**问了 20 个编号问题，分 3 轮**，每轮给推荐答案，**确认前一行代码都不写**——评测结论是“最有用的一个”，前提是你要真的读它的答案、而不是全盘接受；
- `/tdd` 与 `/diagnosing-bugs` 留给“出错代价真的很高的活”：评测建议，下一个含糊任务先上 `/grill-me`，`tdd` 和查 bug 留到关键处；
- 另一路 YouTube 实测（Day 8/30 系列，2026-10-22 数据）：`/grill-me` 问了 8 个问题才写代码，`/tdd` 7 个测试一次全绿，`/diagnosing-bugs` 复现并修好了一个真实的 1 派萨 GST 舍入 bug。

来源：AI Parabellum《Matt Pocock's Skills for Claude Code: Tested Review》（2026-10-31 实测）；YouTube《Stop Vibe Coding: Grill Me, TDD and Debugging Skills for AI Agents | Day 8/30》。以上数字均为第三方实测原文，未做任何改动；评测也如实指出技能组在小项目上更慢更贵，见“照实说的局限”一节。

## 安装 / 使用方式

```bash
# 1. 取技能（二选一：插件自动更新，或 skills.sh 拷可编辑文件；别两个都装，会装两份）
# Claude Code（插件，默认自动更新）
claude plugin install mattpocock-skills@claude-plugins-official

# Codex
codex plugin marketplace add mattpocock/skills
codex plugin add mattpocock-skills@mattpocock

# GitHub Copilot（CLI / VS Code）
copilot plugin marketplace add mattpocock/skills
copilot plugin install mattpocock-skills@mattpocock

# Gemini CLI（手动更新，两条都跑）
gemini skills install https://github.com/mattpocock/skills.git --path skills/engineering
gemini skills install https://github.com/mattpocock/skills.git --path skills/productivity

# 其他 agent（Cursor / OpenCode / Windsurf / Amp / Pi 等）
npx skills@latest add mattpocock/skills -a <agent>

# 2. 每个仓库跑一次配置（选 issue tracker、triage 标签、文档放哪）
/setup-matt-pocock-skills

# 3. 开始用
/grill-me 我要加团队账号          # 先拷问需求
/grill-with-docs 重构支付模块      # 拷问 + 建术语表与 ADR
/tdd 先写失败测试，再实现           # 红-绿-重构
/improve-codebase-architecture     # 定期扫架构，出 HTML 报告
/ask-matt                          # 不知道用哪个，先问它
```

---

*数据核对日期：2026-11-07；星数（316,714）、fork 数（26,495）、关注数（1,632）、创建时间（2026-02-03）、提交数（553）、发布数（10）、许可证（MIT）均为当日 GitHub 仓库页面实测；7 天增量 +9,241 星引自 reporadar，单日 +2,071 星与日榜第 3 引自 git-homed（2026-11-06），11 月 4 日 311,419 星引自 smartotics AI Daily，11 月 1 日 307,711 星与单日 +876 引自 notatechguy；skills.sh 安装量引自 appsgit（2026-11-06 数据：improve-codebase-architecture 1,206,178 次、systematic-debugging 315,685 次）与 YouTube 实测视频（2026-10-13 数据：grill-me 约 130 万次安装）；27 个技能的分组、四个翻车模式与解法、GLOSSARY.md 前后对照例、安装命令、两类触发方式的规则均为仓库 README 当日原文；实测数字引自 AI Parabellum（2026-10-31）与 YouTube Day 8/30 实测视频；README 中无传统架构图，故本期不附架构图，架构以文字说明为准。*

---

## 抖音文案

标题：31万星技能包：先逼AI闭嘴提问

正文：mattpocock/skills 是 Matt Pocock 亲用的 27 个技能：先 /grill-me 拷问需求、再 /tdd 写测试、定期扫架构防代码腐烂。11 月 7 日实测 316,714 星，MIT 开源，源码在 mattpocock/skills。

话题标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode #编程提效

（只提供文案，不承诺自动发布到抖音；发布由用户手动操作。）

## YouTube 文案

Title: 316K Stars: This Skill Makes Your Agent Ask Before It Codes

Description: mattpocock/skills is Matt Pocock's own agent skills pack: 27 small, composable skills that grill requirements first (/grill-me), test first (/tdd), and scan architecture regularly. Verified Nov 7, 2026: 316,714 stars. Source: github.com/mattpocock/skills, MIT, free and open source.

Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode #Coding

（只提供文案，不承诺自动发布到 YouTube；发布由用户手动操作。）

## 视频与发布

- X：未发 X
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-07）实测，星数会持续增长，请以仓库页面实时数据为准。*
