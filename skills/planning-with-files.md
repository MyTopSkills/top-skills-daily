# 第 38 期 · planning-with-files（2026-11-30）

**源码仓库：** https://github.com/OthmanAdi/planning-with-files
**分类：** 编程提效与方法论
**推荐日期：** 2026-11-30

**一句话定位：** 给 coding agent 的“硬盘式工作记忆”：计划、发现与进度写进三个 Markdown 文件，/clear、崩溃、上下文压缩之后，新会话照样从当前阶段接着干。

## 为什么选它

- **本周榜单新血，编码类季军：** Weekly Skill Leaderboard（2026-11-27）编码与开发类第 3 名；该期榜单实行 30 天新鲜度规则，本期上榜者为“100% new blood”。评语称它解决的是 agent 工作里“最被低估的失败模式：上下文被清空”（the context wipe）。
- **28,289 星，还在涨：** GitHub 仓库页实测（2026-11-30 00:57 UTC）：**28,289 stars、2,343 forks**；周榜记录为 28,185 星（2026-11-27），三天涨约 100 星。建仓 2026-01-03，671 次提交、131 个 release，最新版本 v3.29.3——不是昙花一现的新仓库，是持续高频维护的老牌项目。
- **选期说明：** 按规则，本期选的是近两周最热而非过去一周内新发布（建仓于 2026 年 1 月）；热度依据是 11 月 27 日周榜的新上榜 + 28K 星量级 + 仍在发版。
- **想法有来头：** 做法直接取自 Manus 公开讲过的工作方式——“Markdown is my 'working memory' on disk”（Markdown 是我磁盘上的工作记忆）；README 引用了这句话，并注明这是 Meta 以 20 亿美元收购 Manus 之前它就公开的做法。
- **不是只有 Claude Code 能用：** 覆盖 60+ agent、19+ 平台，含中文版 skill（`planning-with-files-zh`），对中文用户友好。
- **Trendshift 当日仓库第 1：** README 顶部挂有 Trendshift “#1 Repository of the Day across all languages” 徽章。

## 详细功能描述

planning-with-files 解决的问题是：几乎所有 coding agent 的待办清单都活在上下文窗口里——窗口一满被压缩、一次 `/clear`、一次崩溃，计划就没了，agent 得花好几轮重新搞清“做到哪了、接下来干嘛”。这个 skill 把计划搬到磁盘上，用文件当工作记忆。

- **一句话核心：** “Context Window = RAM（易失、有限）；Filesystem = Disk（持久、无限）——重要的东西都写进磁盘。”（README 原文）
- **三文件模式（3-file pattern）：** 每个项目只写三个 Markdown 文件——`task_plan.md`（分阶段 + 复选框，/clear 后的恢复点）、`findings.md`（研究笔记与决定，随做随 append）、`progress.md`（会话日志与测试结果）。并行任务则进独立目录 `.planning/YYYY-MM-DD-<slug>/`，用 `.active_plan` 指针选择；纯 Markdown，默认 gitignored，不产生别处的状态。
- **钩子每轮把计划注回上下文：** Claude Code 插件跑 6 个生命周期钩子、Codex 7 个、Pi 8 个、Hermes 3 个、OpenCode 4 个、DeepSeek Harness 4 个——每轮开始时把选中计划重新注入，写完东西后提醒记录，停止前检查完成度。单次钩子触发 289 毫秒（v3.6.0 优化后，此前 2.0–2.4 秒），注入的计划块按 KV-cache 稳定构造。
- **确定性完成门（Stop gate）：** 全部阶段完成前，钩子可以按住 agent 的停止；进度指纹停滞或达到阶段上限时才放行。不是“感觉做完了”，而是按文件里的阶段状态放行。
- **防篡改：** `/plan-attest` 用 SHA-256 锁定 `task_plan.md`，计划正文被改过钩子会拒绝；并行写保护会在已勾选事项或已完成阶段减少时在下一轮告警。
- **会话恢复是文件级、可审计的：** 启动、恢复、/clear、压缩后都自动从项目文件恢复选中计划；自动路径只读项目计划文件，不翻 agent 的会话记录库；想看同项目历史会话要显式用 `session-catchup.py --metadata/--replay`，且 replay 内容按不可信数据对待。
- **多 agent 协作：** 一个 orchestrator 拥有 `task_plan.md`，每个 worker 往自己的 ledger（`.planning/<id>/ledger-<agent>.jsonl`，每事件一行 JSON）里 append，再由 `ledger-summary.sh` 合成固定形状的块；`PLAN_ID` 把终端钉到某一个计划，或用不同 worktree 隔离；同一个计划可以在 Claude Code、Codex、Pi、Hermes、OpenCode 之间中途交接。
- **自检命令：** `/plan-doctor` 对静默失败模式逐项输出 PASS/WARN/FAIL（解析、注入、attestation、安装面、每次触发延迟）；`/status` 一眼看当前阶段与阶段总数；`/plan-goal`、`/plan-loop`（默认 10 分钟一 tick）配合 Claude Code 原生命令做长跑。
- **语言版本：** 除英文原版外有阿拉伯语、德语、西班牙语、简体中文、繁体中文 5 个真实翻译版（SKILL.md 正文、模板与命令输出都本地化），v3.10.0 起翻译版也带完整脚本面。
- **与记忆工具的区别（README FAQ 原话）：** 记忆工具（向量库、知识图谱）帮 agent 回忆过去会话的事实；planning-with-files 管的是当前任务的执行状态——阶段、状态、依赖与完成检查。两者互补，不是替代关系。
- **与 Claude Code plan mode 的关系：** 互补而非二选一——plan mode 是执行前设计并获批方案，planning-with-files 是执行中把 live 状态持久化到磁盘并每轮注回；接受 plan mode 的方案后，让 agent 把它写进 `task_plan.md` 再执行。

## 典型应用场景

1. **跨天长任务：** 重构、迁移、大功能——做到一半下班、第二天新会话一句“继续”，直接从当前阶段接着干，不用先花几轮复述进度。
2. **上下文满了、被压缩也不断线：** 长会话触发压缩摘要后，钩子在压缩前先把计划提醒刷进文件、压缩后从文件恢复，摘要丢了细节、计划文件还在。
3. **崩溃 / 断电后续跑：** 会话被硬停在半途，新会话只说一句“继续这个目录里的工作”，按文件里的阶段接着做，不用重讲一遍。
4. **多 agent 并行分工：** 一个 orchestrator + 多个 worker 各写各的 ledger，互不串台；或两个终端各钉一个 `PLAN_ID`，在同一项目里并行跑两个任务。
5. **换 agent、换机器交接：** 计划、attestation 与完成门都在文件里，Claude Code 做到一半，Codex 或 OpenCode 能接过去继续，同一套文件、同一套规则。

## 架构说明

README 里没有内嵌的独立架构图文件；架构以下述结构转写，核心是一张 README 自带的 Mermaid 流程图（How It Works 一节）与三文件模式，未编造图片链接。

```
上下文窗口 = RAM（易失、有限）        磁盘 = Disk（持久、无限）
        │                                   │
        ▼                                   ▼
┌──────────────────┐   写决定/发现/错误   ┌──────────────────────────────────┐
│  agent 干活      │ ───────────────────▶ │ task_plan.md（阶段+复选框）      │
│                  │ ◀─────────────────── │ findings.md（研究笔记与决定）    │
│                  │  钩子每轮开始时注回   │ progress.md（会话日志与测试结果） │
└──────────────────┘   计划上下文          └──────────────┬───────────────────┘
        ▲                                                │
        │   /clear · 崩溃 · 压缩 砍掉上下文窗口            │ 钩子重读项目计划文件
        └────────────────────────────────────────────────┘
                              ▼
                 新会话从当前阶段恢复（Session Recovery）
                              │
                              ▼
                 全部阶段完成 → Stop gate 放行；
                 进度指纹停滞 / 达阶段上限 → 也放行
```

- **三层：** 第一层是“文件层”（三个 Markdown 文件 + `.planning/` 命名计划目录 + `.active_plan` 指针 + `.attestation` 哈希锁）；第二层是“钩子层”（各宿主的生命周期钩子：注入、写后提醒、压缩前刷盘、停止前检查）；第三层是“命令层”（13 个斜杠命令：`/plan`、`/pwf`、`/status`、`/plan-doctor`、`/plan-attest`、`/plan-goal`、`/plan-loop` 及 5 个语言版 `/plan-xx`）。
- **关键不变量：** 计划状态只以文件为准，钩子只读项目计划文件；多计划并行时 `PLAN_ID` 是唯一选择器，歧义时宁可不注入也不猜；完成门只认文件里的阶段状态，不认 agent 口头说的“做完了”。
- **信任边界：** 自动恢复是文件级、不碰会话记录库；`session-catchup --replay` 的历史摘录按不可信数据对待；`plan-doctor` 是唯一的静默失败自检口——装完先跑它，钩子没生效时它会报出来。
- **可复现（作者自测数据，见下）：** 评测用 Anthropic 的 skill-creator 框架跑（skill v2.21.0，模型 claude-sonnet-4-6，2026-03-06）：30 条可验证断言，有 skill 通过 96.7%（29/30）、无 skill 仅 6.7%（2/30）；三文件模式 5/5 轮评测都遵守、无 skill 0/5；盲测 A/B 3/3 胜；平均 rubric 10.0 vs 6.8。注意：README 自己注明该数衡量的是文件模式保真度，不是长程自主任务的目标漂移；新模型与自主模式尚未覆盖。
- **恢复基准（作者内部基准 v1，2026-07-06，v3.4.0）：** 会话在约一半进度时被硬停，新会话只被告知“继续这个目录里的工作”；有计划文件时平均 5.0 轮恢复、无任何计划方法时 13.3 轮；两边 77/77 轮 pytest 全绿，差的是重新定向成本、不是正确性。README 注明这是项目方自己的测量、非独立对比；当前自动恢复已改为纯文件级，尚未按同一协议重测。

## 安装 / 使用方式

```bash
# 安装（一条命令，全局装到任意 agent）
npx skills add OthmanAdi/planning-with-files --skill planning-with-files -g
# 中文版：--skill planning-with-files-zh（另有 -ar / -de / -es / -zht）

# Claude Code 插件市场路线（带钩子与命令，推荐）
# /plugin marketplace add OthmanAdi/planning-with-files
# /plugin install planning-with-files@planning-with-files

# 开始一个任务：让 agent 先建三个计划文件
/plan
# 或直接说：“plan this task”——多步骤任务 skill 会自己触发

# 装完先自检（钩子没生效时它会报出来）
/plan-doctor

# 常用命令：/status 看当前阶段；/plan-attest 锁计划防篡改；
# /pwf --autonomous / --gated 建自主/门控模式计划
```

- **前置要求：** Claude Code 插件钩子快路径需 CPython 3.6+（无 Python 时走 shell 路由）；Qoder CLI 需 Bash 与 Python 3.10+。
- **注意：** `npx skills add` 路线可能悄悄装成“无钩子”版（项目信任未接受、或 frontmatter 钩子未注册）——钩子才是这个 skill 的核心机制，装完务必跑 `/plan-doctor` 验证；想省事直接走插件市场路线。计划文件默认 gitignored、任务完成后不自动归档，值得留的东西要自己提升到代码、提交或文档里。

## 源码与相关链接

- 源码仓库：https://github.com/OthmanAdi/planning-with-files
- 官方 skill：https://github.com/OthmanAdi/planning-with-files/blob/master/skills/planning-with-files/SKILL.md
- 作者 / 出品方：Ahmad Othman Ammar Adi（@OthmanAdi）
- 许可证：MIT
- 实测参考：GitHub 仓库页 https://github.com/OthmanAdi/planning-with-files（2026-11-30 00:57 UTC：28,289 stars、2,343 forks；建仓 2026-01-03T07:37:28Z；671 commits；131 releases；最新 v3.29.3）；周榜：Weekly Skill Leaderboard 2026-11-27（编码与开发类第 3，28,185 星；该期 100% new blood）；评测数据：README Benchmark Results 一节（Anthropic skill-creator 框架，claude-sonnet-4-6，2026-03-06）与恢复基准 v1（2026-07-06）

## 抖音文案

- 标题：agent 一清上下文就失忆？这招治它
- 正文：planning-with-files 是给 coding agent 的“硬盘式工作记忆”：计划、发现、进度写进 3 个 Markdown 文件，/clear、崩溃、压缩之后，新会话照样从当前阶段接着干。2026-11-27 周榜编码类季军，28,289 星，源码在 OthmanAdi/planning-with-files。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode
- 发布由用户手动操作。

## YouTube 文案

- Title: Your Agent Forgets After /clear? This Skill Fixes It
- Description: planning-with-files gives your coding agent disk-backed working memory: plan, findings and progress live in 3 Markdown files, so after /clear, a crash or compaction, a fresh session resumes at the current phase. #3 in Coding on the Nov 27 Weekly Skill Leaderboard. 28,289 stars. Source: OthmanAdi/planning-with-files.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2127215268300742799)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-30）实测，星数会持续增长，请以仓库页面实时数据为准。*
