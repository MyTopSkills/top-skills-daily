# 第 12 期 · ponytail（2026-11-04）

**源码仓库：** https://github.com/DietrichGebert/ponytail
**分类：** 编程提效与方法论
**推荐日期：** 2026-11-04

**一句话定位：** 让 AI agent 像“最懒的老程序员”那样写代码：能不写就不写，能复用就不重写，写出来的代码自然就少了。

## 为什么选它

- **不是刚建仓的新仓库，但刚经历了一次大改版、且本周仍在被热议**：本期按规则选“经典但近期有重大更新”的那一档，并在报告开头如实说明——仓库建于 2026-06-12，Ponytail 5 于 2026-10-08 发布（585 次 Claude Code 会话实测），5.3 版又新增了 Claude Code 成本看板；2026-10-31 的 Medium 专题、2026-11-04 当天的 DEV 专文、LockerGnome 评测都在讲它。
- **星数仍在快速上涨**：2026-11-04 仓库页面实测 **183,742 stars、10,137 forks**；第三方榜单佐证：hotskills.dev 显示 183.7K、近 7 天 +3.2%，findarepo 2026-11-03 榜单记录 183K、7 天 +5.7K；10 月初第三方记录约 155,231 星，一个月涨了约 2.8 万星。
- **换赛道**：第 11 期是游戏特效、第 10 期是记忆压缩，这一期换到“代码瘦身 / 成本控制”赛道——只要用 AI 写代码的人都用得上，和前面几期不重叠。
- **数据来源与日期**：星数、fork 数、创建时间、许可证均为 2026-11-04 GitHub 仓库页面实测；周涨幅为 hotskills.dev 与 findarepo 2026-11-03 榜单记录；Ponytail 5 实测数据为仓库 README 当日原文。

## 详细功能描述

ponytail 不是新模型、不是新工具，它就是一个提示词规则集：核心文件是 `skills/ponytail/SKILL.md`，精简版是 `AGENTS.md`，仓库里其余 20 个 agent 的插件目录（Claude Code、Codex、Cursor、Gemini CLI、Copilot、OpenCode、Windsurf、Cline 等）都只是把这同一套规则装进不同的 agent。

**1. 7 级“懒人梯子”：写代码前先爬梯子**

每次动手写代码前，agent 必须按顺序停在第一个成立的梯级，绝不跳级：① 这功能到底需不需要存在 → ② 代码库里是不是已经有了 → ③ 标准库能不能做 → ④ 原生平台功能（比如浏览器自带的日期选择器）→ ⑤ 已装的依赖能不能解决 → ⑥ 能不能一句话写完 → ⑦ 实在不行，才写“刚好够用”的最小实现。梯子跑在“理解问题之后”，不是代替理解：规则要求 agent 先读要改的代码、追踪真实调用链，再选梯级。

**2. 懒，但不偷工减料**

规则明确划了红线：信任边界校验、防数据丢失的错误处理、安全、无障碍，这四样永远不能砍。带分支、循环、解析、金钱或安全的逻辑，必须留一个小测试；每次回复结尾要交代“跳过了什么、没检查什么、有什么风险”。

**3. 三档强度，随时开关**

`/ponytail lite | full | ultra | off`：lite 只提醒更懒的替代方案、由人选；full 是默认的严格执行；ultra 是“YAGNI 极端模式”，作者原话是“留给代码库曾经深深伤害过你的时候用”；off 一键关闭。没有任何运行时、不用改项目依赖、不锁定任何平台。

**4. 不只是被动规则，还有三条主动命令**

- `/ponytail-review`：像“半夜会被叫起来修 bug 的老程序员”那样审当前改动——不只看 diff，还读改动触及的代码，查 bug、安全、真实负载、缺测试、慢路径和可删代码；每条结论都写清“代码是干嘛的、哪里会出问题、怎么改、不改会怎样”。实测： planted 问题 100% 找到（没装是 87%），diff 之外的问题 100% 找到（没装是 78%）。
- `/ponytail-audit`：同一套检查扫整个仓库，按“先修哪个”排好序，并先画出入口、数据流向和预期负载再下结论。
- `/ponytail-debt`：把代码里用 `shortcut:` 标记的“以后再说”收进一本账，不让“以后”变成“永不”；`/ponytail-gain` 则打出实测收益记分板。

**5. 5.3 版新增：成本看板（band + board）**

Claude Code 里提示词上方会出现一条 band：当前任务花了多少钱、多少 token、多少 agent 时间、复用率多高、上次改动后测试过没过，按钮可切换强度、跑 review/audit、复制任务为 Markdown；`board` 则打开一个本地页面，汇总各项目的成本与耗时（示例：30 天 61 个会话、20 小时 13 分、$285.30、492.5M token），数据默认只留在本机 `~/.config/ponytail/band/`。需要 Claude Code 2.1.290 及以上。

**照实说的局限**：所有收益数字都是作者自己的实测（见下），不是独立第三方复现；收益依赖模型是否认真执行梯子——README 自己承认，爱较真的推理模型反而可能因琢磨梯子多花 token，并点名 GPT-5.5 有这种情况；旧版 80–94% 的数字来自单次生成基准（基线会掺 prose），不要拿它当现在的承诺；只从 `DietrichGebert/ponytail` 或 npm 的 `@dietrichgebert/ponytail` 安装，作者声明它从不发布 .exe/.dll，带这种文件的仿冒品不是他的。

## 典型应用场景

1. **AI 写代码越写越臃肿时**：让 agent 先爬梯子再动手，日期选择器这类需求直接复用浏览器原生控件，不再手搓一整个日历组件。
2. **想省 token、省 API 账单的团队**：代码量下来了，token、成本、耗时跟着下来（实测见案例卡），评审时要看的 diff 也变薄了。
3. **代码评审提效**：提 PR 前跑 `/ponytail-review`，先让它把 bug、安全、慢路径和可删代码筛一遍，人只看它排在前面的结论。
4. **接手老项目 / 整库体检**：跑 `/ponytail-audit`，按“先修哪个”排序出清单，而不是拿到一长串无差别的 lint 警告。
5. **给 agent 立规矩、又不想锁死**：只是一套提示词规则，不改依赖、不留运行时；觉得太严就降到 lite，觉得碍事就 `/ponytail off`，随时可逆。

## 架构说明

仓库 README 里**没有传统意义的架构图**（顶部是星数徽章与 Ponytail 5 成绩图，“How it works”一节配的是 7 级梯子流程示意图；因未取得可核实的示意图直链，本期不附图片，以下用文字讲清架构）：

```
你的需求（人话 / 一次改动请求）
        │
        ▼
┌─ 规则层：一条提示词 ────────────────────────┐
│  skills/ponytail/SKILL.md（完整版）          │
│  AGENTS.md（读规则文件的 agent 用的精简版）  │
└──────────────┬──────────────────────────────┘
               ▼
┌─ 装载层：20 个 agent 的插件 / 规则目录 ──────┐
│  Claude Code、Codex、Cursor、Gemini CLI、     │
│  Copilot、OpenCode、Windsurf、Cline 等，      │
│  各自把同一套规则注入 agent 上下文            │
└──────────────┬──────────────────────────────┘
               ▼
┌─ 执行层：7 级梯子（理解问题之后才跑） ───────┐
│  读要改的代码 → 追踪真实调用链 → 停在第一个   │
│  成立的梯级 → 只写刚好够用的最小实现         │
│  红线：校验 / 防丢数据 / 安全 / 无障碍不砍    │
│  有逻辑必留小测试，结尾交代跳过与风险         │
└──────────────┬──────────────────────────────┘
               ▼
┌─ 主动工具层：命令 ───────────────────────────┐
│  /ponytail-review 审改动（读触及代码，不只看  │
│    diff）/ /ponytail-audit 扫整库并排序 /     │
│  /ponytail-debt 收 shortcut: 账本 /          │
│  /ponytail-gain 打收益记分板 / 强度 lite·     │
│    full·ultra·off                            │
└──────────────┬──────────────────────────────┘
               ▼
┌─ 可观测层（Claude Code 5.3+）：band + board ─┐
│  band：任务成本 / token / agent 时间 / 复用率 │
│    / 测试状态，提示词上方一条                │
│  board：本地页汇总各项目成本与耗时，数据默认  │
│    只留本机 ~/.config/ponytail/band/          │
└──────────────────────────────────────────────┘
```

关键思想是“**规则即产品**”：没有任何运行时代码在替你省代码，省代码的是 agent 在写之前多问的那几句——需不需要、现成有没有、标准库行不行。代价也在这里：模型不认真执行梯子，收益就打折。

## 安装 / 使用方式

```bash
# Claude Code（两条命令，先加市场、再装插件）
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail

# Codex
codex plugin marketplace add DietrichGebert/ponytail
codex plugin add ponytail@ponytail

# 其他 agent：把 AGENTS.md 复制进项目，或按 INSTALL.md 装 skills/ponytail/SKILL.md
# Gemini CLI：gemini extensions install https://github.com/DietrichGebert/ponytail
```

装好后默认每会话自动生效；调强度或关闭：

```
/ponytail lite | full | ultra | off
/ponytail-review        # 审当前改动
/ponytail-audit         # 扫整个仓库，先修哪个排前面
```

---

*数据核对日期：2026-11-04；星数（183,742）、fork 数（10,137）、创建时间（2026-06-12）、许可证（MIT）、提交数（369）、agent 数（20）均为当日 GitHub 仓库页面实测；周涨幅（hotskills.dev +3.2%、findarepo 7 天 +5.7K）为 2026-11-03 第三方榜单记录，10 月初约 155,231 星为第三方评测记录；Ponytail 5 实测（代码 -53%、时间 -41%、成本 -26%、token -45%、有风险逻辑带测试 98% 对 68%、安全 6 题 30 轮全过、日期选择器 335 行 → 10 行、585 次会话 / 39 任务 × 5 轮 / Opus 5.5）均为仓库 README 当日原文，方法与局限见仓库 benchmarks/results/2026-10-07-agentic.md；README 中无传统架构图，故本期不附图片，架构以文字说明为准。*

---

## 抖音文案

标题：AI 代码越写越长？18 万星技能专治臃肿

正文：ponytail 不是新模型，就是一套规则：写代码前先爬 7 级梯子，能不写就不写、能复用就不重写，日期选择器直接从 335 行砍到 10 行。11 月 4 日实测 183,742 星，源码在 DietrichGebert/ponytail，MIT 开源免费。

话题标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode #编程提效

（只提供文案，不承诺自动发布到抖音；发布由用户手动操作。）

## YouTube 文案

Title: Your AI Writes Too Much Code? This 183K-Star Skill Fixes It

Description: Ponytail isn't a new model — it's one ruleset: before writing code, your agent climbs a 7-rung ladder, skipping what needn't exist and reusing what's already there. A date picker drops from 335 lines to 10. Verified Nov 4, 2026: 183,742 stars. Source: DietrichGebert/ponytail, MIT, free and open source.

Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode #Coding

（只提供文案，不承诺自动发布到 YouTube；发布由用户手动操作。）

## 视频与发布

- X：未发 X
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-04）实测，星数会持续增长，请以仓库页面实时数据为准。*
