# 第 34 期 · Orca（2026-11-26）

**源码仓库：** https://github.com/stablyai/orca
**分类：** 编程提效与方法论
**推荐日期：** 2026-11-26

**一句话定位：** 一支 agent 舰队，用你自己的订阅跑——把 30 多个 CLI agent 装进一个桌面 App，各自在独立 worktree 里并行干活。

## 为什么选它

- **13.8 万星，还在加速涨：** GitHub 仓库页实测（2026-11-26 00:57 UTC）：**138,025 stars、8,836 forks**，MIT 许可证；建仓 2026-03-17，24,902 次提交，1,032 个 release，26 日凌晨仍有新提交（最后推送 2026-11-26 00:56 UTC）。11 月 7 日第三方统计约 11.8 万星，不到 3 周涨约 2 万星。
- **上周涨星最快的 agent skill：** appsgit 统计 2026-11-18 至 11-25 的 7 天窗口，Orca 相关技能（Orca Chat Visuals、Orca CLI）**+8,798 星，排名当周第一**；其次是 Superpowers 的 Diagnosing（+6,556 星）。
- **安装量同样亮眼：** skills.sh 统计（2026-11-19 更新，第三方目录汇总）：仓库技能合计 **317.5K 次安装**，其中 orca-cli 125K、orchestration 104.2K、computer-use 77.3K。
- **新角度：** 往期多是“让单个 agent 更会干活”的技能，Orca 补上的是“让一群 agent 组队干活”——编排、并行、分工、复核，盯着的不再是某一次回答，而是整个舰队的协作方式；且它不卖 token、不卖席位，用的是你自己的 Claude Code / Codex 订阅。
- **有外部背书：** YC-backed（仓库 topics 自标），README 明确支持 30+ CLI agent；多家独立评测（2026 年 7–10 月）称其为 ADE（Agent Development Environment）品类的代表。

## 详细功能描述

Orca 解决的问题是：一个 agent 一次只能干一件事，串行等结果太慢；多开几个终端又互相抢文件、抢上下文，没法协同。Orca 的思路是：给每个任务一个真实的 git worktree、一台 agent 终端、一个浏览器标签页，再由一个总指挥 agent 负责拆任务、派活、收结果。

- **Orca Bots（Slack / Linear / GitHub 里使唤 bot）：** 在 Slack、Linear 或 GitHub 里 @ 一个 bot 说“修这个 bug”，它用你自己的 Claude Code 或 Codex 跑完，回来就是一份测过的 PR；你可以在 Orca 里打开它的工作复核或接手。
- **Orchestration（编排，总指挥 + 工人）：** 大任务交给一个 coordinator agent，它拆成小任务、派给各自独立 workspace 的 worker agent，再把结果收回来。支持任务 DAG、ask/reply 问答流、decision gate（决策关卡）、worker_done / escalation 等待。对应技能 `orchestration`（SKILL.md 原文：任务分派、监督、决策关卡均走 Orca worker，不用普通 subagent 代替）。
- **Parallel Worktrees（并行工作区）：** 任务一键拆成隔离环境，多个 agent 并排干活互不干扰；做完可以对比结果、合并赢的那一份。同一任务还能同时让 Claude 和 Codex 各做一版。
- **Chat or Terminal（聊天与终端互通）：** 任意 agent 可在聊天 UI 或原始 CLI 里跑，两种形态之间切换不丢上下文。
- **Run Anywhere（随处跑）：** 配对远程 Orca Server、在任意 SSH 主机上工作，或给 worktree 配一台云 VM；笔记本合上，agent 照常跑。干完半小时没人理的 agent 会休眠，回来时按原 CLI 的 resume 参数重开。
- **Mobile App（手机遥控）：** 配对手机 App，agent 需要你时推送提醒，你可以在手机上回消息、让工作继续，不用守在桌前。
- **Review AI Output（复核输出）：** 看 diff、在具体改动行上留批注、把针对性反馈发回给 agent；从 diff 起草 commit message 和 PR，把 CI 失败或 PR review 意见发回给 agent 去修。
- **Git Integration / GitHub & Linear, Native：** GitHub 和 Linear 的任务汇在一处，每个任务一键开 workspace。
- **Orca CLI（agent 也能用的命令行）：** Orca 里能做的事，agent 也能通过 `orca` CLI 做：建 worktree、开 worker、控终端、驱浏览器、排自动化，全部命令行化。对应技能 `orca-cli`（SKILL.md 原文：优先于手写 git worktree、临时 PTY 等方式）。注意：Linux 桌面外要使用 `orca-ide`，裸 `orca` 会撞上 GNOME 读屏软件。
- **Design Mode（设计模式）：** 在 Orca 内置浏览器里点任意元素，复制它的 HTML、样式与选择器，贴进 agent 对话。
- **Computer Use / Emulator / Automations 等：** 没 CLI、没 API 的桌面应用也能让 agent 看屏操作；iOS / Android 模拟器可以跑在 agent 旁边，让它自己点、自己验；自动化可按排程跑提示词（每晚依赖升级、每周 triage），可设 shell 前置检查，不通过就跳过。
- **Bot Memory in Markdown：** bot 的 soul 与记忆就是 `SOUL.md`、`MEMORY.md` 两个纯文本文件，可读可改。
- **支持 30+ 个 agent：** Claude Code、Codex、Grok、Cursor、GitHub Copilot、Muse、DeepSeek Harness、ZCode、OpenCode、MiMo Code、Amp、OpenClaude、Antigravity、Pi、oh-my-pi、Hermes Agent、Devin、Goose、Auggie、Autohand Code、Charm、Cline、CodeBuddy、Codebuff、Freebuff、Command Code、Continue、Droid、Kilocode、Kimi、Kiro、Mistral Vibe、Qwen Code、Rovo Dev，以及“任何能在终端跑的 CLI agent”。
- **仓库自带 11 个官方技能：** `skills/` 目录实测（2026-11-26）：orchestration、orca-cli、orca-computer-use、orca-emulator、orca-emulator-android、orca-jira、orca-linear、jira-tickets、linear-tickets、orca-per-workspace-env、orca-plugin-authoring；另有 `skill-guides` 与 `skill-stubs` 目录。技能本体是“发现桩”（discovery stub），装好后从运行中的 Orca 二进制拉取版本匹配的完整指南，文档与程序版本永不漂移。

## 典型应用场景

1. **同一功能，两家 agent 打擂：** 让 Claude Code 和 Codex 在各自 worktree 里各做一版，对比 diff，合并赢的那份，输的直接丢弃。
2. **在 Slack 里派活：** 晨会前在 Slack 对 bot 说一句“修掉 #123 的登录竞态”，回来时已是测过的 PR，打开 Orca 逐行复核即可。
3. **出差路上不断线：** agent 半夜遇到需要拍板的问题，手机推送提醒，直接在手机上回一句话，工作继续跑，不用开电脑。
4. **夜间自动化：** 每晚自动跑依赖升级、每周自动 triage issue、CI 变红自动派 agent 查原因，早上只看结果汇总。
5. **给自研 agent 编排：** 用 `orchestration` 技能让总指挥 agent 按任务 DAG 派发多 worker、设决策关卡，复杂重构拆成可追踪、可复核的流水线。

## 架构说明

README 里没有内嵌架构图或流程图（2026-11-26 实测），README 顶部有一张产品截图（总指挥 agent 并行调度多个 worker + 手机 App 一角）与底部一张 star-history 图。架构按 README「Features」与 `skills/orchestration`、`skills/orca-cli` 的 SKILL.md 转写，未编造图片链接。

```
你（Slack / Linear / GitHub / 桌面 / 手机 App）
        │  一句话派活 / 拍板 / 回消息
        ▼
┌─────────────────────────────────────────────────┐
│  Orca 桌面 App（ADE：Agent Development Environment）│
│                                                 │
│  ┌─ Coordinator agent（总指挥）────────────────┐ │
│  │  拆任务 → 派 worker → 任务 DAG → 决策关卡    │ │
│  │  ask/reply 问答流 · worker_done / escalation │ │
│  └──────────────┬──────────────────────────────┘ │
│                 │  orca orchestration / orca CLI │
│     ┌───────────┼───────────┐                    │
│     ▼           ▼           ▼                    │
│  Worker A    Worker B    Worker C  （可跨机器）   │
│  Claude Code   Codex      Grok …                │
│  各自独立 git worktree + 终端 + 浏览器标签页      │
└─────────────────────────────────────────────────┘
        │  diff 复核 / 批注 / 发回重修
        ▼
  你拍板 → 合并赢的那份 / 发 PR
```

- **三层分工：** 你只负责派活与拍板；coordinator 只负责拆、派、收、等；worker 只负责在隔离 worktree 里干活，三层之间用 Orca 的任务与消息状态机衔接，不直接抢对方上下文。
- **隔离是并行的前提：** 每个 worker 一个真实 git worktree，文件、终端、浏览器标签页都跟着任务走，多个 agent 并排干活不会互相覆盖。
- **技能是“桩 + 版本匹配指南”：** SKILL.md 本身很短，真正的完整指南由运行中的 Orca 二进制按版本现场吐出（`ORCA skills get <name>`），避免文档与程序版本漂移。
- **订阅归你，Orca 不经手 token：** 所有 agent 都用你自己的订阅与登录跑，Orca 不转卖 token、不另收席位费；隐私与遥测见 README 链接的 privacy 文档。
- **运行位置可换：** 本地、SSH 主机、云 VM 三种位置，笔记本合盖后远程继续跑；休眠的 worker 回来时按原 CLI 的 resume 参数重开。

## 安装 / 使用方式

```bash
# 装桌面 App（二选一）
brew install --cask stablyai/orca/orca        # macOS（Homebrew；注意要用全名，裸 orca 是无关软件）
yay -S stably-orca-bin                        # Arch Linux（AUR）
# Windows：去 releases 页下 .exe；Linux 也可下 AppImage

# 给 agent 装技能（任选其一）
npx skills add stablyai/orca --skill orca-cli          # 命令行驱动：建 worktree、控终端、驱浏览器
npx skills add stablyai/orca --skill orchestration     # 多 agent 编排：任务 DAG、决策关卡
npx skills add stablyai/orca                           # 整仓 11 个技能一次装好

# CLI 随 App 自带，启用一次即可（Settings → Experimental → CLI）
orca status --json        # 确认运行状态
orca worktree create --repo id:<repoId> --name fix-login-race --issue 123 --json
orca terminal wait --for tui-idle --timeout-ms 30000 --json
orca orchestration task-list --json
```

- **前置要求：** 已有 Claude Code / Codex 等 CLI agent 的订阅与登录（Orca 用你自己的订阅跑）；装技能需 Node.js + npx；Linux 桌面外请用 `orca-ide` 而非裸 `orca`（会撞 GNOME 读屏软件）。
- **在 agent 里用：** 装好技能后直接说“用 Orca worker 让 Codex 复核这段改动并汇报回来”，或“把这个任务交接给另一个 worktree 的 agent”；编排类需求（拆任务、并行、决策关卡）走 `orchestration`，纯交接与终端操作走 `orca-cli`。
- **注意：** Orca 每天发版，功能清单以 changelog 为准；编排功能为实验性，需在 Settings → Experimental 里开启；首次使用按 App 内 5 分钟新手引导走一遍（加仓库 → 新建任务 → 选项目、机器、agent）。

## 源码与相关链接

- 源码仓库：https://github.com/stablyai/orca
- 官网：https://orca.dev
- 文档：https://docs.orca.dev（README 内链 orca.dev/docs）
- X 账号：https://x.com/orca_build
- 作者 / 出品方：Stably AI（stablyai）
- 许可证：MIT（仓库页实测，2026-11-26）
- 实测参考：GitHub 仓库页 https://github.com/stablyai/orca（2026-11-26 00:57 UTC：138,025 stars、8,836 forks；建仓 2026-03-17；24,902 commits；1,032 releases）；appsgit 当周涨星榜 https://appsgit.com/skills/trending（Nov 18–25：Orca 相关技能 +8,798 星，当周第一）；skills.sh 安装量经第三方目录汇总 https://www.corpusiq.io/docs/hermes/skills/catalog/stablyai-orca-setup（2026-11-19 更新：合计 317.5K 次安装）

## 抖音文案

- 标题：一个窗口指挥一整支 AI 大军？
- 正文：Orca 是开源的 agent 开发环境：Claude Code、Codex、Grok 等 30 多个 agent 各自在独立 worktree 里并行干活，用你自己的订阅，不另收费。13.8 万星，7 天涨了 8800 星，源码在 stablyai/orca。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode
- 发布由用户手动操作。

## YouTube 文案

- Title: One Window. A Whole Fleet of AI Agents.
- Description: Orca is an open-source agent development environment: Claude Code, Codex, Grok and 30+ CLI agents work in parallel, each in its own git worktree, on your own subscription. 138K stars, and the fastest-growing agent skill of the week. Source: stablyai/orca.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2125762657668002180)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-26）实测，星数会持续增长，请以仓库页面实时数据为准。*
