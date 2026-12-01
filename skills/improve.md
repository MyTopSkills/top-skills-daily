# 第 21 期 · improve（2026-11-13）

**源码仓库：** https://github.com/shadcn/improve
**分类：** 编程提效与方法论
**推荐日期：** 2026-11-13

**一句话定位：** shadcn（shadcn/ui 作者）开源的 agent skill——用你最强的模型审计代码库、写出可执行的改进计划，再交给便宜模型去执行；它自己绝不动一行源码，计划就是产品。

> 说明：improve 建仓于 2026-06-10，并非本周新发布；但它本周冲上 GitHub Trending 日榜第 4、周涨约 1,600 星，是近两周最热的 agent skill 之一，按规则选近两周最热的推荐。往期 20 期中没有同类“审计出计划、便宜模型执行”的分工型 skill，不重复。

## 为什么选它

- **星数（GitHub 仓库页实测，2026-11-13 00:58 UTC）：11,546 stars、467 forks、33 watchers**；许可证 MIT；建仓 2026-06-10，23 次提交。
- **本周正在加速：** 2026-11-11 为 10,714 星，登上 GitHub Trending 日榜第 4（当日 +333 星）；2026-11-12 为 11,135–11,150 星（当日 +361 星）；到 2026-11-13 实测 11,546 星——**最近两天涨了约 800 星**，第 46 周（11 月 9–15 日）周涨 +1.6k 星（gittrend.io）。
- **安装量也印证热度：** hotskills.dev 显示 7 天 +23.3%；skills.sh 上约 37,500 次安装。
- **社区密集讨论：** 11 月 11–12 日，Medium、DEV、AI Frontier Post 等多篇实测文章集中报道（AI Frontier Post 还做了全流程 hands-on：每条命令都在 2026-11-11 真实跑过），主题都是同一个反差——“最贵的模型只动脑，最便宜的模型动手”。
- **选它而非本周其他热门的原因：** 本周涨幅更大的 janestreet/agent_skills（第 20 期已推）、addyosmani/agent-skills（2026 年 2 月的老仓库合集）都已覆盖或不符合“新 + 热”优先；improve 是本周 Trending 日榜前列中**唯一没推过的纯 skill**，且“强模型出谋、弱模型出力”的分工思路是往期没有的角度。

## 详细功能描述

improve 解决的核心问题是：**好模型贵、便宜模型又不可靠**。直接让强模型改代码，账单吓人；让便宜模型自由发挥，又容易改错、改偏。shadcn 的解法是把两者分工写死在一个 skill 里——强模型只做判断最值钱的那部分（理解代码库、判断什么值得做、写规格），执行交给便宜模型，而连接两者的是一份**自包含的计划文档**：

- **Recon（摸清家底）：** 先画出仓库全貌——技术栈、代码规范、精确的构建 / 测试 / lint 命令，这些命令会成为每份计划里的验证门。同时读意图文档（ADR、PRD、`CONTEXT.md`、`DESIGN.md`、`PRODUCT.md`），让已定下的取舍不再被当成问题重复上报，方向建议也锚定在产品既定意图上。
- **Audit（九类并行审计）：** 派出并行子 agent，覆盖九个类别：正确性、安全性、性能、测试覆盖、技术债、依赖与迁移、开发者体验、文档、方向（功能建议——每一条必须引用仓库内的证据，拒绝通用空话）。每条发现都带 `file:line` 证据、影响、 effort（工作量）、confidence（置信度）。
- **Vet（自查去伪）：** 子 agent 容易报多，advisor 会亲自重读每一条引用的位置再拿给你看——误报直接丢掉、归因错的纠正、被拒的记下来（下次不再重复出现）。
- **Prioritize（按性价比排序）：** 发现按 leverage（影响 ÷ 工作量，再按置信度加权）排成一张表，你挑哪些值得写成计划。
- **Plan（写计划，不写代码）：** 选中的每条发现写成一个独立文件放进 `plans/`，附索引、推荐顺序和依赖图。计划面向“最弱的执行者”写——一个没见过 advisor 会话、可能小得多的模型也能照着做。
- **计划可执行的三个硬性：** ① **Self-contained（自包含）**：全部上下文内联——精确文件路径、现状代码摘录、仓库规范与范例文件、已验证的命令，没有“如上所述”；② **Verification gates（验证门）**：每一步都以一条命令和预期输出收尾，done 标准机器可判，执行者不用自己判断成没成功；③ **Hard boundaries（硬边界）**：明确的 out-of-scope 清单和 STOP 条件——“如果 X 与计划不符，停下汇报”，而不是让小模型临场发挥；每份计划还盖上写成时的 git commit，执行前先做机械漂移检查。
- **Closing the loop（闭环）：** 计划不是写完就扔：`execute <plan>` 会在隔离的 git worktree 里派一个便宜模型执行，执行完像 tech lead 一样复核——重跑每条 done 标准、检查范围合规、逐行读 diff 对意图，结论是 approve（合并仍由你决定）、打回修改（最多 2 轮）或 block 并打磨计划；`reconcile` 则刷新积压：验证已完成的是否还成立、调查被卡住的并绕开障碍重写、更新漂移的计划、退役已被人顺手修好的发现。加 `--issues` 还能把计划直接发成 GitHub issue，让任何 agent 或人都能在已有工作流里接手。
- **硬规则（写死在 skill 里）：** 绝不修改源码本身（唯一写入是 `plans/`）；绝不运行会改动工作树的命令（只读分析）；绝不复现 secret 值（只给位置和凭证类型，并建议轮换）；让你实现时它会拒绝并指向计划（或建议 `execute`）。

## 典型应用场景

1. **接手祖传代码库：** 新项目第一天跑 `/improve deep`，九类审计一次扫完，按性价比排好表，先修影响大、工作量小的，再决定哪些技术债值得排期。
2. **发版前扫一遍分支：** 提 PR 前跑 `/improve branch`，只审计当前分支改动的部分，带着证据的发现表直接贴进 PR 描述。
3. **技术债排期：** 每周跑一次 `/improve`，把“值得做”和“不值得做”分清楚，reconcile 让积压清单自动保鲜，不再靠人肉记。
4. **省钱的分工：** 预算有限的团队——强模型一个月只跑几次审计出计划，日常执行全交给便宜模型，账单和质量同时保住。
5. **想给项目找方向：** `/improve next` 不审旧账，只给功能建议——每条建议必须有仓库内证据，拒绝“加个 AI 聊天框”式空话。

## 架构说明

仓库 README 本身没有架构图或流程图（README 只有 Install / Usage / How it works 等文字章节），因此本报告不附仓库架构图。技能本身的架构就是 Agent Skills 规范的三层结构，外加一条“审计—计划—执行—复核”的闭环流水线：

- **L1 技能定义层：** `skills/improve/SKILL.md`（含 frontmatter 的 name 与 description，含触发词与用法），agent 靠它发现与路由；同目录 `references/` 放参考资料。
- **L2 指令层（五步流水线）：** Recon → Audit（9 类并行子 agent）→ Vet（advisor 逐条复核）→ Prioritize（leverage 排序表）→ Plan（`plans/` 下一份文件一个发现 + 索引 + 依赖图）。
- **L3 执行与闭环层：** `execute`（隔离 worktree + 便宜模型执行 + tech-lead 式复核，approve / 打回 / block）→ `reconcile`（验证 / 解卡 / 刷新漂移 / 退役）→ `--issues`（计划变 GitHub issue）。
- **README 自带的 ASCII 流程图是真实的架构图（原文照录）：**

```
you          →  /improve                    (expensive model, advises)
plans/       →  001-fix-n-plus-one.md       (self-contained specs)
other agent  →  implements, tests, ships    (cheap model, executes)
```

```
用户跑 /improve
      │  Recon：摸清技术栈、命令、意图文档
      ▼
  Audit：9 类并行子 agent 扫全库，每条发现带 file:line 证据
      │  Vet：advisor 逐条复核，剔误报、记被拒原因
      ▼
  Prioritize：按 leverage 排表 → 用户挑 → Plan：一发现一文件进 plans/
      │  execute：隔离 worktree 里便宜模型执行，复核 diff 给结论
      │  reconcile：验证 / 解卡 / 刷新漂移 / 退役
      ▼
  计划落地；合并始终由你决定
```

## 安装 / 使用方式

```bash
# 一行安装（支持 Agent Skills 格式的任意 agent）：
npx skills add shadcn/improve
```

```text
# 典型首次使用：
# 1. 在仓库里打开 agent，跑 /improve（想省钱先跑 /improve quick）
# 2. 它摸清仓库、审计完，交回一张发现表；回复想立项的编号，如 "plan 1, 3 and 5"
# 3. 计划落进 plans/：一个发现一个文件 + 索引与推荐顺序，先读再用
# 4. 把计划交给任意 agent（"implement plans/001-*.md"），或让 skill 自己跑：
#    /improve execute 001 —— 隔离 worktree 里便宜模型执行、复核后给结论，合并由你决定
# 5. 下个会话跑 /improve reconcile 清理积压：验证已落地的、刷新漂移的、解开卡住的
```

- **常用命令：** `/improve`（完整审计）`/improve quick`（只扫热点）`/improve deep`（全量穷举）`/improve security`（也可换 perf / tests / bugs 等单类聚焦）`/improve branch`（只审当前分支）`/improve next`（功能建议）`/improve plan <描述>`（跳过审计直接写规格）`/improve review-plan <文件>`（批改已有计划）；均可加 `--issues` 同步发成 GitHub issue。
- **注意：** 仓库最后一次 push 是 2026-09-12，规则稳定但新框架习语要等后续更新；计划写成时的 git commit 会盖戳，执行前先做漂移检查。

---

## 源码与相关链接

- 仓库：https://github.com/shadcn/improve
- 技能文件：https://github.com/shadcn/improve/blob/main/skills/improve/SKILL.md
- 实测教程（AI Frontier Post，2026-11-11）：https://aifrontierpost.com/articles/shadcn-improve-agent-skill-codebase-audit-tutorial/
- Trending 报道（Medium，2026-11-12）：https://medium.com/@abhinav.dobhal/this-weeks-top-github-ai-repos-put-coding-agents-to-work-auditing-code-26579d841458
- 许可证：MIT（仓库页实测，2026-11-13）
- 语言：技能本体为 Markdown（SKILL.md + references）；无依赖、无自带脚本

## 抖音文案

- 标题：强模型只审代码不干活？一周涨1600星
- 正文：shadcn 开源的 improve 技能，让最强的模型审代码、写计划，再交给便宜模型去执行，自己绝不动源码。11,546 星，本周登上 GitHub Trending 日榜第 4。源码：github.com/shadcn/improve。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #shadcn #ClaudeCode

## YouTube 文案

- Title: Your Best Model Audits, Your Cheapest Executes | Top Skills Daily Ep. 21
- Description: shadcn's improve skill turns your strongest model into a senior advisor: it audits any codebase across nine categories and writes self-contained plans with verification gates — then a cheaper model executes them. It never touches your source code. Source code: github.com/shadcn/improve
- Tags: #TopSkillsDaily #AIAgent #OpenSource #shadcn #ClaudeCode

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2121441011406701045)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-13）实测，星数会持续增长，请以仓库页面实时数据为准。*
