# 第 10 期 · claude-mem（2026-11-02）

**源码仓库：** https://github.com/thedotmack/claude-mem
**分类：** 编程提效与方法论
**推荐日期：** 2026-11-02

**一句话定位：** 一个跨会话记忆压缩系统：不是聊天记录备份，而是让 agent 在会话结束后自动把做过的事记下来、开新会话时自动把相关上下文还回来，关掉的会话不断线。

## 为什么选它

- **昨天刚登顶**：GitHub 趋势日报 Daily Diff 的 2026-11-01 日榜首位就是 claude-mem，当日新增约 **1,700 star**；第 44 周（10 月 26 日–11 月 1 日）周榜也把它排在前列。
- **体量已是第一梯队**：2026-11-02 仓库页面实测 **109,287 stars、9,565 forks、3,782 commits**，当前版本 **v15.8.1**（页面显示 Latest，5 小时前刚发布过提交）。
- **近期仍在高频更新**：官方架构文档 2026-10-20 更新，v5.5.0 把搜索 skill 从 "search" 改名 "mem-search"、触发有效率从 67% 提升到 100%（文档自述）；仓库近期还接了 Grok Bot、T3 Code、OpenClaw Gateway、DeepSeek Harness 等新宿主——符合“经典但近期有重大更新”的第二优先规则。
- **和往期换赛道**：第 6–9 期连着四期都是设计类 skill（Hallmark、baoyu-design、ai-design-skills、unslop），这一期换到记忆赛道：设计解决“做出来的东西像不像人做的”，记忆解决“agent 第二天还记不记得昨天干了什么”。

## 详细功能描述

claude-mem 的核心是一套“记下来、压一压、到时候还回来”的流水线，全程自动，不用手动写备忘：

**第一步 —— 钩子自动记（Lifecycle Hooks）**

插件在 Claude Code 的生命周期事件上挂钩子：SessionStart（开会话）、UserPromptSubmit（发消息）、PreToolUse（读文件前）、PostToolUse（每次工具调用后）、Stop（停下时）、SessionEnd（会话结束），每一步都是一条无 shell 的 `claude-mem hook claude-code <event>` 命令。也就是说：你正常干活，它在后台把工具调用、观察结果默默记下来，不用你专门交代“记住这个”。

**第二步 —— Worker 处理 + 本地库存放**

本地 Worker 服务（Express HTTP API，Bun 管理，默认端口 `37700 + (uid % 100)`）读到观察记录后，用 Claude Agent SDK（或 Gemini / OpenRouter）生成语义摘要，写回 **SQLite** 数据库（`~/.claude-mem/claude-mem.db`，含 FTS5 全文索引）；可选 **Chroma** 向量库做语义检索。另有一个 React 做的 Viewer 界面（Worker 自带，SSE 实时推送），可以实时看记忆流、按项目过滤。

**第三步 —— 下个会话自动注入**

新会话开始时，SessionStart 的 context 钩子从库里读出相关摘要，注入上下文——昨天调到一半的 bug、定过的接口约定、踩过的坑，不用重讲一遍就能接着干。

**第四步 —— 三层渐进披露查记忆（省 token 的关键）**

查记忆不靠一股脑全倒出来，而是 `mem-search` skill / MCP 工具的三层：

1. `search` —— 先给紧凑索引，每条结果约 50–100 token；
2. `timeline` —— 看中某条，再看它前后时间线上的上下文；
3. `get_observations` —— 最后只把筛过的几条 ID 取完整详情，每条约 500–1,000 token。

README 自述这样“先筛后取”约省 **10 倍 token**；文档另给一组数：skill 方式比 MCP 方式每会话约省 2,250 token（skill 前置约 250 token + 按需加载的完整指令约 2,500 token）。

**其他值得知道的点**

- **隐私控制**：内容包上 `<private>` 标签就不会被存下来；截图功能默认关闭、需手动 opt-in，云同步开启时才上传。
- **团队共享**：TeamBrain 是可选的共享工作区，每个人自己决定分享什么，个人请求和 review 笔记保持独立。
- **多宿主**：除 Claude Code 外，已有 OpenClaw Gateway（一键 `curl … | bash`）、Cursor、Grok Bot、T3 Code、Pi、DeepSeek Harness、OMP 等安装路径；注意 `npm install -g claude-mem` 只装 SDK，不注册钩子，必须用 `npx claude-mem install` 或插件市场安装。
- **局限（照实说）**：安装后要先在浏览器用邮箱 magic link 登录、领 memory key 才能用官方 observer（30 天免费试用，到期自动回落到自己的 Anthropic plan）；也可以用 `--provider` 跳过登录、走自己的 OpenRouter / Gemini key 或本地 observer。记忆存在本地 + 可选云同步，换电脑要自己处理同步；它记的是“做过什么”，不是帮你做决策——方向错了，它只会帮你把错的方向记得更牢。

## 典型应用场景

1. **昨天调的 bug，今天接着修**：昨天定位到一半的认证 bug，今天开新会话直接问“昨天那个认证 bug 查到哪了”，它从时间线里把相关观察和结论翻出来，不用把报错和排查过程重讲一遍。
2. **长项目跨周推进**：一个功能分几周做，每次开会话它自动带回上次的接口约定、待办和踩坑记录，不用每次先花半小时“唤醒” agent。
3. **换 agent、换项目也不断线**：同一套记忆可在 Claude Code、Codex、OpenCode 等宿主间用（按各宿主的安装路径装好后），换工具不等于换脑子。
4. **团队交接与复盘**：用 TeamBrain 共享“这个模块为什么这样定”的决策记录，新人接手先查记忆再动手；Viewer 界面按项目过滤、回看某段时间的记忆流，复盘时有据可查。
5. **给 agent 立规矩、查旧账**：想知道“我们之前是不是已经踩过这个坑”，直接自然语言问一句（如 "What bugs did we fix?"），三层检索先给索引、再取详情，不用翻几十页聊天记录。

## 架构说明

仓库 README 里**没有架构图或流程图**（顶部只有 star-history 曲线图），官方架构文档页同样只有文字，故此处不附图片，以下是按仓库 README 与官方架构文档（docs.claude-mem.ai/architecture/overview，2026-10-20 更新）核实的文字架构：

```
新会话开始（SessionStart 钩子）
        │
        ▼
┌─ 注入层：context 钩子 ────────────────────────┐
│  从 SQLite 读相关摘要，注入本次会话上下文      │
└──────────────┬───────────────────────────────┘
               ▼
┌─ 记录层：生命周期钩子 ────────────────────────┐
│  UserPromptSubmit / PreToolUse(Read) /        │
│  PostToolUse(*) / Stop / SessionEnd，          │
│  每事件一条 claude-mem hook claude-code <event>│
└──────────────┬───────────────────────────────┘
               ▼
┌─ 处理层：Worker 服务 ─────────────────────────┐
│  Express HTTP API（Bun 管理，SSE 实时推送）    │
│  用 Claude Agent SDK（或 Gemini / OpenRouter） │
│  把观察记录处理成语义摘要                      │
└──────────────┬───────────────────────────────┘
               ▼
┌─ 存储层：SQLite + 可选 Chroma ────────────────┐
│  SQLite 存会话、观察、摘要；FTS5 全文索引；    │
│  Chroma 做语义向量检索；文件在                │
│  ~/.claude-mem/claude-mem.db                  │
└──────────────┬───────────────────────────────┘
               ▼
┌─ 检索层：mem-search / MCP 三层披露 ───────────┐
│  search（紧凑索引）→ timeline（时间线）→      │
│  get_observations（只取筛过的详情）            │
│  另有 HTTP API 与 React Viewer 界面（/viewer） │
└───────────────────────────────────────────────┘
```

关键架构思想是“**记全、压薄、用时再取**”：钩子保证记全（不靠人主动交代），Worker + 摘要保证压薄（存的是语义摘要不是原始流水），三层披露保证用时再取（先索引后详情，token 花在刀刃上）。另一个思想是“**本地优先**”：库在本地 SQLite，Worker 在本地跑，云同步和托管 observer 都是可选项，不是必选项。

## 安装 / 使用方式

```bash
# 最常用：一条命令装好（装完按提示在浏览器用邮箱登录领 key，可跳过登录走 --provider）
npx claude-mem install

# 其他宿主
npx claude-mem install --ide opencode   # OpenCode 1.3.4+
npx claude-mem install --ide t3code    # T3 Code（Codex / Claude Code）
npx claude-mem install --ide pi        # Pi
npx claude-mem install --ide antigravity

# 或在 Claude Code 插件市场里装
/plugin marketplace add thedotmack/claude-mem
/plugin install claude-mem
# 装完重启 Claude Code，旧会话的上下文会自动出现在新会话里

# OpenClaw Gateway
curl -fsSL https://install.cmem.ai/openclaw.sh | bash
```

查记忆（MCP 工具三层用法，README 原例）：

```
search(query="authentication bug", type="bugfix", limit=10)
# 先看索引，挑中 #123、#456
get_observations(ids=[123, 456])
```

---

*数据核对日期：2026-11-02；星数（109,287）、fork 数（9,565）、commit 数（3,782）、创建时间（2025-08-31）、许可证（Apache-2.0）、版本（v15.8.1）均为当日 GitHub 仓库页面实测；2026-11-01 日榜首位、当日 +1.7K star 为 Daily Diff 趋势日报记录；v5.5.0 有效性、每会话省约 2,250 token、Worker 端口与数据库路径为官方架构文档（2026-10-20 更新）所述；约省 10 倍 token、索引与详情的 token 量级为仓库 README 自述。README 与官方架构文档中均无架构图或流程图，故本期不附图片，架构以文字说明为准。*

---

## 抖音文案

标题：换个会话就失忆？给它装个记忆

正文：claude-mem 不备份聊天记录，它在后台自动记你做过的事、压成摘要，下个会话自动还回来，昨天调的 bug 今天接着修。11 月 1 日登上 GitHub 日榜第一，仓库 109287 star，源码在 thedotmack/claude-mem，Apache-2.0 开源免费。

话题标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode #Agent记忆

（只提供文案，不承诺自动发布到抖音；发布由用户手动操作。）

## YouTube 文案

Title: New Session, Same Memory? Meet claude-mem

Description: claude-mem doesn't back up chat logs — it quietly records what your agent does, compresses it into summaries, and hands the context back next session, so yesterday's bugfix resumes today. #1 on GitHub's daily trending Nov 1, 109,287 stars. Source: thedotmack/claude-mem, Apache-2.0, free and open source.

Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode #AgentMemory

（只提供文案，不承诺自动发布到 YouTube；发布由用户手动操作。）

## 视频与发布

- X：未发 X
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-02）实测，星数会持续增长，请以仓库页面实时数据为准。*
