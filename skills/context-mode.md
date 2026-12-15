# 第 50 期 · context-mode（2026-12-12）

**源码仓库：** https://github.com/mksglu/context-mode
**分类：** 编程提效与方法论
**推荐日期：** 2026-12-12

**一句话定位：** 工具输出别再塞爆上下文——本地沙盒里算完，只把答案给 agent，99% 字节留在你自己机器上。

## 为什么选它

- **昨日涨星趋势第一：** thejesh23 每日更新的 AI plugin 榜（2026-12-11T18:56:50Z 更新）：context-mode 24 小时涨 **+727 星**，排 Top 20 trending 第一；7 天涨 **+1,751 星**。GitHub 仓库页实测（2026-12-12 00:56 UTC）：**36,826 stars、2,495 forks、123 watchers**。
- **品类新：** 前 49 期有设计、视频、记忆、搜索类 skill，但没有一个是"上下文工程"：context-mode 是第一期专门治 agent 上下文被工具输出塞爆的 skill——读文件、跑测试、抓网页，每次结果都全量进窗口，窗口满了就压缩、压缩完就忘事。
- **数据扎实、可复现：** README 的每个头条数字都标了口径：36 行 ≥10KB 原始输出、每行 5 次取中位，插件把中位 **99.4%** 的输出字节留在上下文外（2026-11-01 bench，bench/results 有原始 JSON，`cd bench && node run.mjs` 可离线复跑）。
- **采用量真实：** 36K GitHub stars、**1.1M npm downloads**（2026-12-11 读 stats.json）；2026-02-28 上过 Hacker News 首页（570+ points、107 comments，标题"MCP server that reduces Claude Code context consumption by 98%"）。
- **成熟且在维护：** 仓库建于 2026-02-23，4,934 次提交、256 个 release；支持 11 个 coding agent，每个 agent 的安装都用真实二进制在 CI 里跑过（Linux/macOS/Windows）。

## 详细功能描述

context-mode 解决的问题是：coding agent 读文件、跑命令、抓网页，每一份结果都原样进上下文窗口——一次 `gh issue list`、一页文档、一段日志就能吃掉几万 token，窗口很快塞满，压缩之后细节全丢。它的做法是**把活挪到本地沙盒里干**：完整输出存进你机器上的 SQLite 索引，agent 只拿到它问的那一部分。

- **一句话核心：** "A free, local plugin for 11 coding agents. It keeps tool output out of your agent's context window and keeps all usage data on your machine."（给 11 个 coding agent 的免费本地插件：把工具输出挡在上下文窗口外，所有使用数据留在你机器上。）
- **Code Mode（核心机制）：** agent 不直接读数据，而是写一小段脚本在沙盒里跑，只有脚本打印出来的东西进上下文。README 实跑例：抓 5,000 条 JSON 问最长标题，原始 1,039,898 B，进上下文只有 393 B，省 99.96%。
- **Hooks 拦截：** `PreToolUse` hook 在工具运行前检查：WebFetch、curl/wget、内联 HTTP/构建命令、超过 16,384 B 的整文件 Read、`cat`/`tail` 式整文件倾倒，都会被拦下并给出确切的 `ctx_*` 替代调用；宿主先跑工具的平台则由 `PostToolUse` hook 把超 4,096 B 的输出整份入索引、只回最佳匹配片段。
- **本地索引与搜索：** 完整输出按 ≤4,096 B 切块，进 SQLite FTS5 双表（Porter 词干表查词、trigram 表查路径与名字片段），`ctx_search` 用 BM25 + Reciprocal Rank Fusion 排序；每个项目一个 `~/.context-mode` 下的 `context.db`。
- **长会话不断片：** hooks 记录每次 prompt、编辑、命令、工具错误与决策；上下文压缩后给 agent 一份 ≤2,048 B 的状态快照，`ctx_resume` 读回快照、`ctx_search` 按关键词找回任何旧输出。bench 里 40 次工具输出 + 一次压缩的脚本会话记录 442,893 B，恢复块只有 2,019 B。
- **9 个 ctx 工具：** `ctx_execute`（沙盒跑代码/命令，只回打印结果）、`ctx_batch`（多命令一次跑、入索引、搜索）、`ctx_index`（文件/文本/URL 入索引）、`ctx_search`（搜本地索引）、`ctx_resume`（状态块或单行全文）、`ctx_stats`（省了多少）、`ctx_doctor`（安装自检，逐项 PASS 或修复命令）、`ctx_upgrade`（装/升级/卸载）、`ctx_purge`（按会话/来源/项目删索引数据）；另带 `ctx-doctor`、`ctx-stats`、`ctx-upgrade` 三个 skill。
- **11 个 agent 通用：** Claude Code、Codex、Gemini CLI、Qwen Code、Pi、OMP、OpenCode、Copilot CLI、Kiro、VS Code（Copilot）、ZCode——每个都有自己的安装命令，hooks + MCP + skills 三件套齐全。
- **隐私边界写得明明白白：** 插件零遥测、数据全在本地、装完可离线用；联网只有四种你或 agent 主动发起的调用（抓 URL、查版本、升级、安装），还有守卫测试扫描源码保证这张表属实。注意沙盒是"输出留在沙盒"，代码仍以你的用户身份在主机上跑，所以 agent 自己的权限确认要留着。
- **它不会做的事：** 不收插件费（永久免费，ELv2 source-available 许可，家用商用都免费；保留的是"拿它做托管服务"这一项）；不把数据发到云端。另有付费的 Context Mode Gateway（托管服务，管整个对话的 Recall/Memory 等），与免费插件是两个产品，单机单项目用插件就够。

## 典型应用场景

1. **跑大测试套件只看结论：** 1,106 个 Vitest 测试的 verbose 输出 62,909 B，进上下文 429 B（省 99.3%，2026-11-01 bench）——失败的是哪几个，一眼看清。
2. **日志与 lint 报告先过滤再看：** Docker 日志 60,374 B → 587 B（99.0%）；Biome lint JSON 288,523 B → 577 B（99.8%）；1,999 行 syslog 数认证失败，216,485 B → 566 B（99.7%）。
3. **GitHub 批量信息一次列清：** `gh issue list` 列 40 个 issue：182,943 B → 850 B（99.5%）；25 个带检查状态的 PR：195,471 B → 776 B（99.6%）；300 条带文件统计的 git log：164,385 B → 268 B（99.8%）。
4. **抓大文档/API 只取相关段落：** 265 KB 文档页 WebFetch：271,731 B → 439 B（99.8%）；214 KB API 回复：219,175 B → 291 B（99.9%）；React useEffect 文档页找示例与规则：601,984 B → 20,860 B（96.5%）。
5. **一下午的长会话调试：** 读文件、跑套件、查文档全程大输出不进窗口；压缩后靠 ≤2,048 B 快照 + `ctx_search` 找回旧输出，不用从头交代背景。

## 架构说明

README 里没有内嵌的独立架构图文件（架构以"How it works"11 步 + Tools 表的文字结构呈现）；下面按仓库原文讲清它。

```
你的 agent（Claude Code / Codex / Gemini CLI 等 11 个）
        │  工具调用（Read / Bash / WebFetch / MCP 工具…）
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Hook 层（PreToolUse / PostToolUse / SessionStart）             │
│ 运行前拦截：WebFetch、curl、超 16,384 B 整文件 Read、cat 倾倒    │
│ → 拦下并给出确切的 ctx_* 替代调用；宿主先跑的平台运行后替换       │
│ （超 4,096 B 输出整份入索引，只回最佳匹配片段）；hook 出错永远     │
│ exit 0 放行，agent 不会因为插件坏掉而停工                        │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 沙盒层（Code Mode：ctx_execute / ctx_batch）                   │
│ agent 写短脚本，脚本在本地读数据、算答案，只有打印结果回上下文     │
│ （上限 16,384 B）；超时 600 秒杀整个进程组；环境变量去掉预加载项   │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 索引层（SQLite FTS5，~/.context-mode/<项目>/context.db）       │
│ 完整输出 ≤4,096 B 切块双表入索引（词干表 + trigram 表）；        │
│ ctx_search 以 BM25 + RRF（k=60）排序，片段 ≤800 B；            │
│ 日志 journal 记录 prompt/编辑/命令/错误/决策，压缩后 ≤2,048 B    │
│ 状态快照经 ctx_resume 读回                                     │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 交付层（MCP 工具 + 3 个 skill）                                 │
│ 9 个 ctx_* 工具；/ctx-stats 看省了多少、/ctx-doctor 自检、      │
│ /ctx-upgrade 升级；数据全在本地，零遥测，ctx_purge 可删          │
└──────────────────────────────────────────────────────────────┘
```

- **三层：** 第一层是"Hook 层"（运行前拦截或运行后替换，决定什么不进窗口）；第二层是"沙盒层"（Code Mode：脚本算、只回打印结果）；第三层是"索引层"（SQLite FTS5 存全文、随时搜回，journal + 快照保长会话连续性）。
- **速度（2026-11-01 bench，5 次取中位）：** hook 耗时比裸 `node` 启动多 7.5–12.3 ms；`ctx_search` 20 次查询（8 个已索引文件）中位 1.62 ms；`ctx_index` 约 150 ms/MB。
- **技术栈（README 自述）：** Node.js 24.15.0+（Windows 另需 Git for Windows）；Node 内置 `node:sqlite`（WAL 模式）；npm 包名与命令都是 `context-mode`；Claude Code、Codex、Gemini CLI、Qwen Code 从 GitHub 装，其余走 npm 或各自插件市场。
- **信任边界：** 插件免费且本地、零遥测；沙盒代码以你的用户身份运行（文件、网络、环境变量都在），agent 自己的权限确认别关；付费 Gateway 是独立托管服务，请求会过它的服务器，与插件的本地模型分开看。

## 安装 / 使用方式

```bash
# 方式一：Claude Code 插件市场（推荐）
claude plugin marketplace add mksglu/context-mode
claude plugin install context-mode@context-mode

# 方式二：npm 通用路线（所有 agent 都能用）
npm i -g context-mode
context-mode setup        # 显示计划、备份旧配置、再应用；也是修复命令

# 装完重启 agent，然后在 agent 里自检
#   /ctx-doctor   逐项 PASS 或给出修复命令
#   /ctx-stats    看这段时间省了多少输出

# 直接对 agent 说人话即可，例：
#   "Fetch https://jsonplaceholder.typicode.com/photos.
#    Which photo has the longest title, and how many
#    titles contain the word 'est'?"
```

- **前置要求：** Node.js 24.15.0 或更高；Windows 另需 Git for Windows（shell 工具跑在 Git Bash 里，doctor 会查）。
- **使用步骤：** 按你的 agent 选安装命令（11 个 agent 各有自己的块，README Install 一节逐个列了装/更新/查/删）→ 重启 agent → `/ctx-doctor` 自检 → 正常干活，大输出自动被 hook 拦下走沙盒与索引 → `/ctx-stats` 看节省报告（真实报告例：1015.5 KB 变成 3.7 KB，99.6% 留在窗口外，约 259K tokens）。
- **注意：** `context-mode setup` 会先备份你原有配置再改，步骤中断会恢复；卸载用 `context-mode setup --remove` + `npm rm -g context-mode`。付费 Gateway（`npx @context-mode/cli`）是另一个产品，不装也不影响插件。

## 源码与相关链接

- 源码仓库：https://github.com/mksglu/context-mode
- 作者：mksglu
- 出品方：mksglu（个人维护，README 自述"maintainer writes every change"）
- 许可证：Elastic License 2.0（ELv2，source-available；可免费使用、复制、修改、分享，家用商用都免费，保留"做成托管/管理服务对外提供"等三项）
- 实测参考：GitHub 仓库页 https://github.com/mksglu/context-mode（2026-12-12 00:56 UTC：36,826 stars、2,495 forks、123 watchers；建仓 2026-02-23T05:56:28Z；4,934 commits；当前 commit b389b89a41053740695bfb61f7a8abc445b42bf4；256 个 release、267 个 tag）；近 24 小时/7 天热度：thejesh23/ai-plugin-rankings（2026-12-11T18:56:50Z 更新）24h +727 星排趋势第一、7d +1,751 星；npm 下载 1.1M（2026-12-11，stats.json）；状态：持续维护

## 抖音文案
- 标题：上下文总被塞爆？这插件省 99%
- 正文：context-mode 是给 11 个 coding agent 的免费本地插件：大文件、日志、API 回复先在本地沙盒里算完，agent 只拿答案，完整输出进 SQLite 索引随时搜。36,826 星，昨日涨星趋势第一。源码在 mksglu/context-mode。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode
- 发布由用户手动操作。

## YouTube 文案
- Title: Stop Tool Output From Eating Your Context — 99% Saved
- Description: context-mode is a free, local plugin for 11 coding agents: big files, logs and API replies get crunched in a local sandbox, your agent gets only the answer, and the full output stays in a searchable SQLite index. 36,826 stars, #1 trending yesterday (+727 in 24h). Source: mksglu/context-mode.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2131557910853673079)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-12 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-12）实测，星数会持续增长，请以仓库页面实时数据为准。*
