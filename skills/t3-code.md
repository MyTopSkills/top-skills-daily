# 第 32 期 · T3 Code（2026-11-24）

**源码仓库：** https://github.com/pingdotgg/t3code
**分类：** 编程提效与方法论
**推荐日期：** 2026-11-24

**一句话定位：** 开源的 coding agent 控制台——Claude Code、Codex、Cursor、OpenCode 等装在你电脑上的 agent，一个界面全管，桌上开线程、手机上批活。

## 为什么选它

- **7.4 万星，正在加速涨：** GitHub 仓库页实测（2026-11-24 00:56 UTC）：**74,732 stars、12,414 forks**，MIT 许可证；建仓 2026-02-08，13,353 次提交，869 个 release。
- **11 月涨势全站前三：** RepoTrending 2026-11-23 实测：当日 **+2,049 星（日榜第 2）**、30 天 **+41,932 星**（2026-10-24 至 11-23）；gittrend.io 11 月榜第 3（当月 +36.1 万星口径为 +36.1k）。对照：11 月 8 日 51,402 星 → 11 月 16 日 61,728 星 → 11 月 20 日 66,397 星 → 11 月 23 日 71,590 星 → 11 月 24 日 74,732 星，半个月涨了约 2.3 万星。
- **新角度：** 往期多是 SKILL.md 方法论或单功能技能，T3 Code 是“控制面”——不替你写代码，而是把已经装好的 agent 统一管起来，还能手机遥控；补上了 agent 生态里“怎么管 agent”这一块。
- **诚实说明：** 按任务第 6 条，本期选的是近一个月涨势最猛的 agent 生态项目之一，不是全新发布——仓库 2026 年 2 月就建了，当前是 0.1.x 快速迭代期（11 月 19 日最新稳定版 v0.1.10，另有 nightly 构建）；热度来自 11 月的持续加速（单日 2,000+ 星），而非单日脉冲。
- **同类里最开放：** 与 Orca（舰队式并行，偏付费/云端）不同，T3 Code 免费 MIT、不转卖 token、用你已有的订阅；与各家官方桌面端（单厂商）不同，它跨厂商、桌面/网页/手机三端同服。

## 详细功能描述

T3 Code 解决的问题是：agent 越装越多，Claude Code、Codex、Cursor 各有各的窗口、各有各的登录，人在桌前还好，出门就断档。T3 Code 在它们前面加一层统一控制面，README 原话：“T3 Code runs the coding agents on your machine and gives them one fast interface. Start a thread at your desk, then approve the next step from your phone.”（它跑你电脑上的 coding agent，给它们一个统一的快界面；桌上开线程，手机上批下一步。）

- **用你已有的订阅，不转卖 token：** README「What you get」第一条就是 "Your subscriptions. T3 Code does not resell tokens. It drives the agents you are already signed in to."（你的订阅，它不转卖 token，只驱动你已经登录的 agent。）先在本机装好并登录 agent（如 `claude auth login`、`codex login`），T3 Code 直接接管。
- **所有 agent 一个地方：** 支持 Claude Code、Codex、Cursor、OpenCode、Grok Build、Antigravity、Kiro、Pi、Muse Code、fx 以及任何 ACP agent；**线程中途可以换模型**，还可以让 Claude 把任务交给 Codex（"Change models in the middle of a thread. Let Claude hand a task to Codex."）。
- **桌面、网页、手机三端同屏：** 一个服务器，所有客户端看到同样的线程；iOS 与 Android 都有 App，另有 Web 端（app.t3.codes）与 Electron 桌面端。手机只是遥控器，活仍在电脑上干，电脑需保持开机。
- **远程就绪：** 在任何机器上跑 agent，通过本地网络、Tailscale 或内置的 T3 Connect 连过去；T3 Connect 目前免费，每个账号最多连 3 台跑 T3 Code 的机器（手机和浏览器不计入），`t3 up` 时可选 T3 Connect、局域网或两者都用。
- **Git 内置：** 每个线程可以在自己的 worktree 里工作；看 diff、提交、推送、开 PR 一个按钮完成。
- **快是功能：** README 明确说性能就是功能之一，会实测性能，并把掉帧当 bug 修。
- **开放：** MIT 许可证，README 原话 "If you don't like something, fork it."（不喜欢就 fork。）仓库自带 `.agents/skills` 与 `skills/t3-workflows` 目录，也提供 agent skill。
- **四档权限模式：** 每个线程或项目可选 Supervised（监督）、Auto-accept edits（自动接受编辑）、Auto、Full access（完全访问，初始默认），出门用手机批命令时可按线程收紧。
- **MCP 对外连接：** 文档列有「Connect outside agents over MCP」，可把外部 agent 接进来。

## 典型应用场景

1. **出门接着改代码：** 桌上开个线程让 Claude Code 重构模块，地铁上打开手机 App，看到它要删文件——点一下批准或驳回，不用等回家。
2. **一个任务跨 agent 接力：** Claude 先写实现，觉得某段该换个模型审一遍，线程内直接把任务交给 Codex，不用复制粘贴上下文。
3. **多 agent 并行不串台：** 三个线程各占一个 Git worktree，分别跑前端、后端与测试，diff 各看各的，互不污染，最后一个按钮提交、推送、开 PR。
4. **家里电脑当服务器：** 电脑上跑 `t3 up`，出差只带手机或轻薄本，用 T3 Connect 或 Tailscale 连回家里的机器，agent 照常干活。
5. **给 agent 立规矩：** 日常线程用 Supervised 模式，每一步都先过目；可信的格式化、跑测试类线程放 Auto-accept edits，省去反复点确认。

## 架构说明

README 里没有内嵌架构图或流程图（2026-11-24 实测），架构按仓库 `docs/internals/01_architecture.md`（2026-11-24 00:57 UTC 实测）转写，未编造图片链接。README 顶部有一张桌面端 + 手机端对照的宣传图（链接见源码链接节），可作产品形态佐证。

- **核心原则：执行留在拥有工作区的环境里。** Web、桌面、移动客户端通过认证 RPC 控制它；远程客户端绝不能用自己的文件系统、provider 凭证或机器状态替代环境的。桌面端也打包了一个服务器，但渲染器遵循同一边界。
- **四层分工（架构文档「Ownership boundaries」照录）：**
  - **Server（`apps/server`）：** 拥有 provider 进程、终端、Git、检查点、持久状态与项目文件。
  - **Client runtime（`packages/client-runtime`）：** 跨 Web、桌面、移动共享连接管理与领域状态，重连与多环境行为不分叉。
  - **Contracts（`packages/contracts`）：** 独立版本化的客户端与服务器之间的类型化线路边界；订阅只发送客户端需要的状态；socket 的认证不等于授权其上每个方法。
  - **Providers（`packages/provider-*`）：** 各 provider 的协议与 quirks 藏在适配器后面；编排层与客户端只读能力（capabilities），不读 provider 名字。
- **持久意图与副作用：** 编排状态以事件定夺；orchestrator 串行化命令、决定事件但不做 I/O；EventSink 在一个数据库事务里提交事件、持久化投影、命令回执与 outbox 副作用，再通知订阅者；effect worker 在提交后执行副作用、把结果反馈为命令。命令回执只表示“意图已提交”，不表示 provider 或后续工作已完成。
- **检查点：** 用隐藏 Git ref 做工作区快照，不给用户分支加提交；回滚检查点时若 provider 不能回滚对话，先拒绝回滚、再碰文件系统。
- **桌面进程隔离：** 原生模块不加载在 Electron 主进程启动路径上；可能崩溃或卡住的原生能力（无障碍、窗口捕获等）在带截止时间的隔离子进程或 worker 里跑。

```
手机 / 网页 / 桌面（三端同屏）
        │ 认证 RPC（Contracts 类型化边界）
        ▼
Server（apps/server）：provider 进程 / 终端 / Git / 检查点 / 持久状态
        │
        ├─▶ Providers 适配器：Claude Code / Codex / Cursor / OpenCode / …
        │   （编排层只读能力，不读 provider 名字）
        │
        ├─▶ Orchestrator：串行化命令 → 决定事件（不做 I/O）
        │        → EventSink 一个事务提交事件 + 投影 + 回执 + outbox
        │        → effect worker 事后执行副作用、结果反馈为命令
        │
        └─▶ 检查点：隐藏 Git ref 快照，不污染用户分支
```

## 安装 / 使用方式

```bash
# 桌面端（macOS）
brew install --cask t3-code

# Windows
winget install T3Tools.T3Code
# 或 scoop install extras/t3code

# 命令行（装 t3 命令；跑 t3 即启动服务器并打开网页端）
curl -fsSL https://t3.codes/install.sh | sh

# Windows PowerShell
irm https://t3.codes/install.ps1 | iex

# 不安装试一次
npx t3@latest

# 手机：App Store / Google Play 搜 T3 Code，再按远程访问文档连上电脑
```

- **前置要求：** 本机先装好并登录至少一个 agent，例如装 Claude Code 后跑 `claude auth login`，或装 Codex CLI 后跑 `codex login`；T3 Code 本身不提供模型与 token。
- **远程连接：** 电脑上跑 `t3 up`，按提示选 T3 Connect（目前免费、每账号最多 3 台机器）、局域网或 Tailscale；手机 App 通过配对链接或 T3 Connect 连上，电脑需保持开机。
- **权限模式：** 每个线程或项目在 Supervised / Auto-accept edits / Auto / Full access（初始默认）里选，出门用手机批命令建议先用 Supervised。
- **注意：** 仍在 0.1.x 快速迭代期，CLI 参数与 provider 支持变化较快；iOS 目前为 TestFlight 邀测。

## 源码与相关链接

- 源码仓库：https://github.com/pingdotgg/t3code
- 官网：https://t3.codes
- Web 端：https://app.t3.codes
- 架构文档：https://github.com/pingdotgg/t3code/blob/main/docs/internals/01_architecture.md
- 作者：pingdotgg（T3 Tools）
- 许可证：MIT（仓库页实测，2026-11-24）
- 出品方：pingdotgg / T3 Tools
- 实测参考：RepoTrending 星数页 https://repotrending.com/repo/pingdotgg/t3code/（2026-11-23：71,590 星，当日 +2,049，30 天 +41,932）；11 月榜 https://gittrend.io/monthly/2026-11（第 3 名，当月 +36.1k 星）；T3 Code 指南（2026-11-20 实测 66,397 星、v0.1.10）https://toris.kr/en/posts/t3-code-open-source-control-plane-mobile-guide

## 抖音文案

- 标题：手机遥控 AI 写代码？7 万人都在用它
- 正文：T3 Code 是开源的 coding agent 控制台：Claude Code、Codex、Cursor 一个界面全管，桌上开线程、手机上批活。30 天涨了 4.2 万星，源码在 pingdotgg/t3code。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode
- 发布由用户手动操作。

## YouTube 文案

- Title: Control Your AI Coder From Your Phone — 74K Stars
- Description: T3 Code is the open-source control plane for your coding agents — Claude Code, Codex, Cursor and more in one window. Start a thread at your desk, approve the next step from your phone. 74K stars and climbing. Source: pingdotgg/t3code.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2125037977302610003)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-24）实测，星数会持续增长，请以仓库页面实时数据为准。*
