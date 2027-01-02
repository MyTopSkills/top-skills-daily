# 第 71 期 · Flywheel（2027-01-02）

**源码仓库：** https://github.com/hindsightai/flywheel
**分类：** 编程提效与方法论
**推荐日期：** 2027-01-02

**一句话定位：** 让 AI 对结果负责，不只对任务负责——Flywheel 是 Hindsight 出品的记忆优先 AI 团队操作系统，给一支 AI 团队一个业务结果长期负责，队长定目标写计划、你批准才招人，复盘存进团队自己的记忆库，下次先想起上次为什么失败再决定怎么改。
**出品方：** Hindsight（Hindsight AI）
**许可证：** MIT

## 为什么选它
- **新 + 热：** 2026-12-29 正式发布（v0.1.1），2027-01-02 08:56（Asia/Shanghai）仓库页实测 **1,998 星 / 434 fork / MIT / 3,257 commits**（仓库 2026-10-21 建、发布前已开发约两个月）；Upstar 24 小时 agent-skills 涨幅榜第 1（+1,279，1 月 1 日 21:52 UTC），本周（12-26–1-1）涨幅榜第 3（+1,961）。
- **品类新意：** 不是又一个单任务 Agent，而是把「记住上次为什么失败」做成系统中心：目标、计划、实验、复盘、记忆连成一个飞轮。
- **X 无火热原帖可核：** 检索到官方 @hindsightdotai 发布视频的转述，但未核到火热原帖链接与互动数据，视频/小红书用官方案例（每周 10 个合格销售会议），如实记录，不编造。

## 详细功能描述
- 给团队一个业务结果长期负责：队长提出北极星目标与衡量指标，你批准/否决/要求修改；队长写计划并列出需要的角色，你接受计划后才招人。
- 实验纪律：跑实验时队长先定改什么变量、看什么指标、哪天复盘；到期 Flywheel 把决定带回队长，证据薄可以延长测试。
- 团队记忆：复盘时记录发生了什么、你纠正了什么、下一个 Agent 做类似工作前该知道什么，存入每支团队自己的 Hindsight 记忆库；后来可以找到这段记录并打开原始复盘核对。
- 官方案例：目标每周 10 个合格销售会议。一类受众几乎每封邮件都回复却很少约会，另一类很少回复但来的人真到场；记得联系过谁、为什么选他们、哪些回复变成了会议，下周才知道把力气花在哪。没有记忆，同一个模型每个周一会犯同一个「很合理」的错误。
- 现成团队目录 16 支，覆盖营销、销售、客服、财务、人事、研究（如答客服工单、约销售会议），可看角色/技能/例行后改成自己的，也可把自己的配置打包给别人装。
- 可给 Agent 自己的 skills 与文档、定时例行工作、要跟踪的结果；仪表盘看进度，收件箱收需要你处理的草稿、问题或决定。
- 运行方式：每个 Agent 用 Claude Code 或 Codex CLI 跑（已有订阅或 API key）；默认装在本机，Postgres 存计划/任务/产出/批准历史，Hindsight 本地服务存记忆；也可用 Docker / Kubernetes 部署到服务器。
- 诚实边界：0.1.1 早期版，发布未公布客户与成效数据；模型与连接工具会收到任务所需数据，若记忆放 Hindsight Cloud，团队记忆会去云端；首次本地启动要下载几 GB。

## 典型应用场景
1. 销售：以每周合格会议数为目标，记住哪类受众真到场，逐周调整投入。
2. 客服：以回复时限内答完工单为目标，复盘沉淀常见问题与你的纠正。
3. 营销/内容：以搜索点击等指标跑实验，到期复盘决定保留还是延长。
4. 研究/竞品跟踪：定时例行收集，记忆库保存历次判断与依据。
5. 财务/人事等后台职能：从目录挑现成团队，改角色、技能与审批规则后长期运行。

## 架构说明
README 有产品界面图（收件箱、团队目录、计划页），无架构图图片，文字流程：
```
你定业务结果 → 队长提北极星+指标（你批准）
→ 队长写计划列角色（你接受才招人）
→ 队员用 Claude Code / Codex 做任务，关键决定进收件箱等批准
→ 实验：定变量/指标/复盘日 → 到期带回决定（保留或延长）
→ 复盘写入团队 Hindsight 记忆库（发生了什么/你纠正了什么/下次注意）
→ 下一次决策先召回记忆，再改计划（飞轮转起来）
存储：Postgres（计划/任务/产出/批准历史）+ Hindsight 记忆服务（每队一库）
```

## 安装 / 使用方式
- 需要 Node.js 22.19 或更新，以及 Claude Code 或 Codex CLI。
- 一条命令：`npx @hindsightai/flywheel onboard`；引导会检测本机 Claude Code / Codex、让你选订阅或 API key，启动本地 Postgres 与 Hindsight 记忆服务、装后台服务并打开 Web app（Windows 在终端运行而非后台服务）。
- 在 Web app 里从零建团队，或从目录装现成团队；安装预览会列出它用的账号、下载与可选付费服务。
- 源码运行：`pnpm install && pnpm dev`（Web 3200、API 4800 端口）。

## 热度数据来源
- GitHub 仓库页实测 2027-01-02 08:56 CST：1,998 星、434 fork、MIT、3,257 commits，建仓 2026-10-21T00:35:31Z。
- Upstar：24 小时涨幅榜第 1（+1,279，1 月 1 日 21:52 UTC）；本周（12-26–1-1）涨幅榜第 3（+1,961）。
- 发布：2026-12-29 Hindsight 官方发布 Flywheel，v0.1.1。
- X：未核到火热原帖，记录为 X 无火热原帖可核。

## 抖音文案
- 标题：AI别只干活，要对结果负责
- 正文：Flywheel 是 Hindsight 刚发布的开源 AI 团队系统：给团队一个业务结果长期负责，队长定目标写计划、你批准才招人，实验到期带回决定，复盘存进团队自己的记忆库，下次先想起上次为什么失败。发布 4 天涨到 1,998 星，单日涨幅第一。源码在 hindsightai/flywheel。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #AIAgent #效率工具

## YouTube 文案
- Title: Make AI Own the Outcome, Not Just the Task — 1,998 Stars in 4 Days
- Description: Flywheel by Hindsight is a memory-first operating system for AI teams. Give a team one business outcome, approve its plan and hires, and let experiment reviews land in the team's own memory bank so it recalls why past attempts failed before deciding next. Source: hindsightai/flywheel.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode #Codex

## 视频与发布

- X：https://x.com/ITopSkills/status/2139166635717992711
- YouTube：待发（授权失效待重新授权）

*本页内容来自 2027-01-02 的每日推荐报告；星数为推荐当日实测。第 71 期，2026-10-24 首期起连续 71 天。*
