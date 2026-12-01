# 第 33 期 · Caveman（2026-11-25）

**源码仓库：** https://github.com/JuliusBrussee/caveman
**分类：** 编程提效与方法论
**推荐日期：** 2026-11-25

**一句话定位：** 让 coding agent 说得更少、读得更少的技能 + 本地代理——回答变短、工具输出变小，代码原样不动，脑子照样大。

## 为什么选它

- **12.2 万星，还在涨：** GitHub 仓库页实测（2026-11-25 00:56 UTC）：**122,650 stars、7,158 forks**，Apache-2.0 许可证；建仓 2026-04-04，2,065 次提交，59 个 release。11 月 15 日第三方报告约 12.04 万星（当日增速约 +508 星/天），10 天又涨约 2,250 星。
- **有外部实测背书，不是自说自话：** Adobe Research 的 CAVEWOMAN 论文引用本仓库，8 个模型、5 个数据集上成本降低 1.4–2.4 倍；JetBrains 86 个真实编码任务配对 A/B 测试：质量无可测损失（p = 0.82），输出 token 少 8.5%；Elasticsearch Labs 复刻后响应 token 少 63.6%，结论“零信息丢失”。
- **登顶过：** Hacker News 第 1（904 分）、2026 年 7 月 GitHub Trending 总榜第 1、Trendshift 2026 年 4 月当日第 1 仓库；ThePrimeagen 视频评价：“No way this actually works.”
- **近期有重大更新（按任务第 6 条说明）：** 不是全新发布——仓库 2026 年 4 月就建了，当前是 4.x 大版本期：4.0（2026-10-13）把 caveman 从单一技能扩展为“六块石头”（Say less / Read less / Auto / Blocks / Waste fixes / Browse），最新版 v4.2.0；11 月又新发布免费的 **Caveman Code**（终端 coding agent，同一订阅、同一窗口），Terminal-Bench 4 上比 Codex 每解出任务便宜 21%（GPT-6.1 Sol：$1.21 vs $1.52）。
- **新角度：** 往期多是“让 agent 更会干活”的技能，Caveman 是“让 agent 少花钱”——省的是 token 账单，补上了 agent 生态里“成本控制”这一块；且作者在 README 里主动写明了各项数据的局限（见文末诚实说明），数字可信度高于只报喜的项目。

## 详细功能描述

Caveman 解决的问题是：agent 会话里大部分 token 花在废话上——寒暄、 hedging、重复上下文，以及动辄几万 token 的日志、JSON、CSV、测试输出。它的思路分两半，README 原话：“Caveman make your AI agent say less and read less. Code stay exact. Brain still big.”（让 agent 说得更少、读得更少；代码保持精确；脑子照样大。）

- **Say less（说得少）：回答风格压缩。** 一套写作规则：先给答案、不寒暄不复述；一句话一个意思、最多 20 个词、主动语态；冠词可以省，但 *not / never / no / only* 永不省，数字和单位保持精确；代码、命令、路径、报错信息逐字原样。基于飞机维修手册受控英语 ASD-STE100。三个强度：`/caveman`（标准）、`/ultracave`（激进）、`/megacave`（文言文）。实测（10 道开发问题、Claude Opus 5.5）：无指令 6,983 token → “Answer concisely.” 4,334 → `/caveman` 4,119 → `/ultracave` **2,693**。README 诚实提醒：真正的基线是 “Be concise”，`/caveman` 在其上只再省 3%（中位数），`/ultracave` 省 35%。
- **Read less（读得少）：工具输出压缩。** 本地代理在模型读到日志、JSON、CSV、测试输出之前先压缩，原文保留在本地磁盘、agent 随时可取回。实测（6 个合成大工具输出任务、18 组对照、2026 年 8 月引擎）：整个会话输入 token 少 **33.2%**（885,793 → 591,673）；单文件压缩更夸张：CSV 28,041 → **314**（省 98.9%）、日志 22,810 → 348、YAML 20,447 → 178、测试输出 18,806 → 203、JSON 18,837 → 281；18 组对照答案 18/18 全对。HTML 暂无压缩器，反而变差 9.9%，README 红行保留未删。
- **Auto（新）：按问题选模型和 effort。** 在 agent 的模型选择器里出现一个 Auto 选项，难题上大模型、简单问题省着用。实测（85 个真实编码任务、SWE-Interact + SWE-Together，各试一次）：Opus 5.5 xhigh 每问 $7.83、解出率 44.3%、中位 35.2 分钟；Auto（仅 Claude 模型）$3.59、解出率 43.7%、中位 15.9 分钟——成本 **0.46 倍**，时间不到一半。需免费登录才开启，只在 Claude Code、OpenCode 和 ChatGPT 登录的 Codex 里可用。
- **Blocks（新）：代码模式复用脚本。** Agent 写代码时习惯反复手写同一段脚本（比如 `go test -v ./... | tail -20`），Blocks 把常用脚本存进仓库、每次 PR 检查、agent 再遇到直接调用一行。实测：`go test -v ./...`（326 个测试）原始 10,561 token → agent 手写 tail 版 397 → Block `test-summary` **76**；1.4 MB JSON 文件 251,893 → Block `json-peek` 227。内置 8 个 Block：`json-peek`、`jsonl-stats`、`test-summary`、`first-error`、`wait-for`、`grep-defs`、`http-json`、`replace-in-file`。目前为预发布版（v0.1.0-rc.5），仅 Python、无沙箱。
- **Waste fixes（省 token 诊断）：** `caveman learn` 扫描本机已有的 agent 历史，排出 token 都花在哪，并可逐个 diff 应用修复；新功能“暖缓存”：离开一会儿回来时保持 Anthropic 的 prompt cache 不失效。
- **Browse（浏览压缩）：** `caveman browse <url>` 把网页压成给 agent 的压缩版；200 行表格的 Playwright 快照 15,704 token → **121**；整页比 Playwright 小 14.9%。
- **支持 30+ 个 agent：** Claude Code、Codex、Gemini CLI、Cursor、OpenCode、Windsurf、Cline、Copilot 等，一次安装全覆盖；另有 Claude 插件、Gemini 扩展、Vercel AI SDK / LangChain / OpenAI / Anthropic 调用的中间件。
- **隐私口径（README 原文照录）：** skill 本身在本机运行、不发送任何内容（例外：`/caveman-compress` 会把要压缩的文件发给已配置的模型提供方）；CLI 默认发送使用统计（命令、token 数、随机安装 ID、操作系统、IP），不含提示词、代码、文件路径；`caveman telemetry off` 或 `DO_NOT_TRACK=1` 可永久关闭；Auto 只在登录并选中后才把最近两次提问等发给 Caveman Cloud，免费计划可能保留用于改进路由。

## 典型应用场景

1. **查长日志不烧钱：** 线上报错甩出 2 万行日志，agent 以前全读进去再分析，现在先压到 300 多 token 再读，同样定位到根因，会话输入直接少一半。
2. **给 API 账单瘦身：** 按量付费的 agent 会话里，回答啰嗦是大头开销；`/ultracave` 让每次回复从近 7,000 token 压到约 2,700，代码和报错一字不动。
3. **处理大 JSON / CSV：** 1.4 MB 的 JSON 响应文件、几万行的 CSV，agent 不用全量读入上下文，用 `json-peek` 这类 Block 抽关键字段就够。
4. **长会话降本：** 多轮调试会话越跑越贵，Read less 让整个会话输入少 33.2%，Auto 再把简单问题分流到便宜模型/低 effort，成本压到约一半。
5. **给自研 agent 省钱：** Caveman Cloud（同项目云端部分）给自己开发的 agent 做可观测性 + 评估 + 自动降本：提议更便宜的改法，先在录制的真实流量上跑评估，答案一样好才经你批准发 PR。

## 架构说明

README 里没有内嵌架构图或流程图（2026-11-25 实测），架构按 README「Six rocks, one install」与各小节转写，未编造图片链接。README 顶部有一张星标历史图（star-history.com 生成），可作热度佐证。

```
你的提问（原样，不改写）                工具输出（日志 / JSON / CSV / 测试输出）
        │                                        │
        ▼                                        ▼
┌──────────────────┐                    ┌──────────────────┐
│  Say less（技能） │                    │  Read less（本地代理）│
│  /caveman · /ultracave · /megacave   │  压缩后进上下文      │
│  回答先给答案、一句一意、代码逐字原样 │  原文留本地磁盘、可取回│
└────────┬─────────┘                    └────────┬─────────┘
         │                                        │
         ▼                                        ▼
┌──────────────────────────────────────────────────────────┐
│  Auto（新）：按问题难度选模型 + effort（需登录）            │
│  Blocks（新）：常用脚本存仓库，agent 直接调用一行           │
│  Waste fixes：caveman learn 排 token 去向，逐 diff 修复     │
│  Browse：网页压成 121 token 的压缩版                        │
└──────────────────────────────────────────────────────────┘
         │
         ▼
  模型（你自己的订阅 / 密钥，30+ agent 通用）
         │
         ▼
  Caveman Cloud（可选，面向自研 agent）：可观测性 → 评估 → 自动降本提案 → 你批准才发 PR
```

- **两条压缩管线互不重叠：** Say less 只管模型“说出来”的输出 token（输出 token 单价通常是输入的数倍）；Read less 只管模型“读进去”的工具输出 token；系统提示词、工具定义等 harness 开销两者都不碰。
- **两个关键设计决策（README「Proof」节）：** Adobe 研究发现改写*你的*提示词会让答案变差，所以 caveman 永不改写用户提示词；JetBrains 发现 agent 会话主要是代码和工具调用，声音（风格）不碰这些，所以压缩只落在 agent 读的东西和运行的东西上。
- **原文可恢复：** 所有被压缩的工具输出原文都保留在本地，agent 随时可以取回；`/caveman-compress` 改写记忆文件时会先备份。
- **安装即全开、各自有开关：** 六块石头安装后默认全开，`caveman status` 查看状态，`caveman off browse` 可单独关闭某一块；只有 Auto 需要账号（免费）。

## 安装 / 使用方式

```bash
# 一条命令装全部（Mac / Linux / Windows），自动识别已装的 agent
npx @caveman-ai/cli@latest

# 只要技能、不要代理
npx skills add JuliusBrussee/caveman -g

# Claude Code 插件（每会话自动启动，子 agent 也生效）
claude plugin marketplace add JuliusBrussee/caveman && claude plugin install caveman@caveman

# Gemini CLI
gemini extensions install https://github.com/JuliusBrussee/caveman

# 每台机器上所有 agent 一次装好
curl -fsSL https://raw.githubusercontent.com/JuliusBrussee/caveman/v4.2.0/install.sh | bash

# Windows PowerShell
irm https://raw.githubusercontent.com/JuliusBrussee/caveman/v4.2.0/install.ps1 | iex
```

- **前置要求：** Node.js 22.13+；装完后直接用原来的 `claude`、`codex` 等命令即可，caveman 已生效；用你自己的订阅和登录，不转卖 token。
- **在 agent 里用：** 输入 `/caveman`（Codex 里是 `$caveman`）开启，`/ultracave` 更激进，`/megacave` 是文言文版；说 `stop caveman` 恢复原样。`/caveman-commit` 写一行 Conventional Commit；`/caveman-review` 逐行给 review 结论；`/caveman-stats` 看本会话真实 token 用量。
- **常用终端命令：** `caveman status`（看开了哪些石头）、`caveman learn`（token 花在哪）、`caveman trial -- claude`（拿自己的真实工作做 A/B 对照）、`caveman shrink -- pnpm test`（压缩嘈杂的命令输出）、`caveman doctor`（每行一个问题 + 修复方法）。
- **诚实说明（README 自述的局限，照录）：** Auto 的 0.46 倍成本是中期结果、实验只跑了一半，0.5 分的解出率差距在样本量下无法区分（±7）；Read less 的 33.2% 是 2026 年 8 月旧引擎跑的，HTML 暂无压缩器；skill 本身的规则约占 1,160 个输入 token；按请求数付费（如 GitHub Copilot）时，回答变短省不了钱；Blocks 是预发布版，仅 Python、无沙箱。
- **注意：** 4.0 之前装过旧版的，安装命令要加 `@latest`，否则本机旧版会优先生效。

## 源码与相关链接

- 源码仓库：https://github.com/JuliusBrussee/caveman
- 官网：https://caveman.so
- 文档：https://docs.caveman.so
- 技术报告（The caveman phenomenon）：https://caveman.ac/labs/articles/caveman-phenomenon
- 作者：Julius Brussee（Caveman Labs）
- 许可证：Apache-2.0（仓库页实测，2026-11-25；3.0.0 起全仓 Apache-2.0）
- 出品方：Julius Brussee / Caveman Labs
- 实测参考：GitHub 仓库页 https://github.com/JuliusBrussee/caveman（2026-11-25 00:56 UTC：122,650 stars、7,158 forks）；11 月 15 日 AI 热库报告 https://raw.githubusercontent.com/JuliaYu907/github-ai-radar/main/reports/2026-11-15/github_ai_hot_repo_2026-11-15_en.md（当时 120.4k 星、日均 +508 星）

## 抖音文案

- 标题：AI 废话太多？这个技能让它闭嘴省钱
- 正文：Caveman 让 coding agent 说得更少、读得更少：同样一个 React 修复，63 个 token 变成 20 个；整个会话输入 token 少 33.2%，代码一字不动。12.2 万星，源码在 JuliusBrussee/caveman。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode
- 发布由用户手动操作。

## YouTube 文案

- Title: Your AI Talks Too Much — This Skill Cuts Tokens by a Third
- Description: Caveman makes your coding agent say less and read less: the same React fix drops from 63 tokens to 20, and whole sessions use 33.2% fewer input tokens — code untouched. 122K stars and climbing. Source: JuliusBrussee/caveman.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2125399270886904020)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-25）实测，星数会持续增长，请以仓库页面实时数据为准。*
