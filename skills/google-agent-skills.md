# 第 18 期 · Google Agent Skills（2026-11-10）

**源码仓库：** https://github.com/google/skills
**分类：** 官方合集与专项
**推荐日期：** 2026-11-10

**一句话定位：** Google 官方出的 190+ 个 Agent Skills 大合集，一条命令装进你的 AI agent，干谷歌云的活全按官方做法来。

> 说明：这不是一个本周刚发布的新仓库——它 2026 年 3 月建仓、随 Google Cloud Next 2026 发布。但它正是过去一周最热的 skill 之一：7 天涨 1,799 星、登上 GitHub 日榜第 3。按任务规则第 6 条，选近两周最热的一个，并在此说明原因。

## 为什么选它

- **星数（GitHub 仓库页实测，2026-11-10 00:56 UTC）：23,775 stars、1,989 forks**；许可证 Apache-2.0；最近一次推送 2026-11-09。
- **涨得快：** 近 7 天新增 1,799 星（reporadar，2026-11-08 数据）；2026-11-08 当天 +449 星，登上 GitHub Trending 日榜第 3 名；累计 30 次登上 trending。
- **爬坡曲线：** 发布时 15,000 星，约两个月后破 21,000 星（Google Cloud 官方博客，2026-10 下旬数据），到 2026-11-10 已是 23,775 星。
- **够官方：** 出品方就是 Google，仓库里的 190 多个技能由 Google 各产品团队编写；另有 7 个姊妹仓库（Agent Development Kit、Android、Dart、Firestore、Flutter、Google Maps Platform、高级 Cloud Storage 技能）。
- **社区也在推：** dev.to 2026-11-08 热门文章《Don't Write More Prompts. Install These 10 Trending 'Skills' Instead》把它列为本周十大热门技能第 4 名；多家追踪站（tolsai、digisoulhub）11 月 7–8 日专门写了介绍。
- **选它而非本周其他热门的原因：** 本周涨幅靠前的多为单点方法论合集或已推过的系列（mattpocock/skills 第 15 期、unslop 第 9 期）；google/skills 是“官方技能库”这个品类的标杆——它是唯一一个由云厂商官方按产品化流程维护的超大技能库，且有公开的技能生产流水线可讲，适合做一期。

## 详细功能描述

google/skills 解决的核心问题是：**AI agent 干谷歌云的活时，常常凭“记忆”瞎编命令和步骤**——gcloud 旗标写错、API 用法过时、排障全靠猜。Google 的解法是把官方做法写成技能，让 agent 照着做：

- **190+ 个技能，覆盖全家桶：** 入门（Google Cloud 上手、IAM 鉴权、Foundation Builder）、多产品方案（解构上云、部署 AI agent、RAG 企业搜索、混合搜索）、AI/ML（Agent Platform 全套、Gemini API、Genkit 四语言、BigQuery AI）、基础设施（GKE 相关约 40 个技能：建集群、自动扩缩、排障、成本优化）、数据库与分析（BigQuery、AlloyDB、Spanner、Cloud SQL）、开发者工具（gcloud CLI 技能、Cloud Build）、管理工具（监控告警、日志、成本分析）、Well-Architected Framework 六大支柱、安全与身份（SecOps、IAM、Security Command Center）、Web/应用托管（Cloud Run、Firebase）、广告（Google Ads API、移动广告 SDK）等。
- **gcloud 技能是典型代表（v1.0.3，仓库实测）：** 它在 SKILL.md 开头就立了一条强制规则——所有 gcloud 命令、旗标的既有知识都被视为“过时、容易幻觉”，**必须先跑 `gcloud help <leaf_command>` 校验叶子级语法，才准给命令或写计划**；父级 help 不算数，禁止用网上搜索代替。这就是“官方技能”相对普通提示词的差别：不是告诉你怎么做，而是先堵住 agent 瞎编的路。
- **技能即产品，不是文档：** Google Cloud 官方博客明确写了这条原则——文档是讲给人听的，技能是驱动 agent 的推理回路、工具选择和执行路径的；技能里一句话写错，就可能让 agent 调错旗标、陷入死循环、浪费 token。所以每次改动都按产品发版来对待。
- **六道自动关卡 + 人工审批（官方博客公开的流水线）：** 每次改动进内部仓库都会触发 CI/CD：① 结构合规（目录、文件清单、分类）② 技能 linter（frontmatter、命名、Markdown 规范）③ 语义化版本（行为改动必须升版，新技能从 1.0.0 起）④ 评估套件（必须附带新鲜的评估报告，对比有技能/无技能的 agent 表现）⑤ 链接校验（PR 时查相对链接，每周一用 lychee 全量扫外链）⑥ AI 评审 agent（用一个专门的评审技能来审技能）——全部通过后，还要人类专家（通常是该技能的领域专家）最终批准，才能同步到 GitHub。
- **确定性与概率的边界：** AI 评审 agent 强制执行一条规则——严格的命令序列、JSON 解析、部署步骤必须放在 `scripts/` 可执行脚本里，Markdown 指令只留给需要判断的事（选架构、诊断日志、综合代码）；脚本必须非交互（用旗标/环境变量传参、带 `--help`、破坏性操作带 `--dry-run` 或确认旗标，结构化数据走 stdout、报错走 stderr）。
- **装一次，处处能用：** 支持 Claude Code、Codex、Antigravity CLI 三种插件形态；也可以用 skills CLI 一行装好、按需挑技能、按项目或全局安装；更新用 `npx skills update`，不自动后台更新——版本由开发者自己决定，关键技能可以锁定在已知可用的版本上，保证行为可复现。

## 典型应用场景

1. **上云开局：** 新项目第一次上 Google Cloud，让 agent 按“Onboarding + Foundation Builder + IAM 鉴权”三件套走官方流程搭地基，而不是凭记忆拼一份过时的配置。
2. **GKE 排障：** 节点 NotReady、TPU 切片建不出来、Pod 挂在 repair 状态——仓库里有 20 多个 GKE 排障技能，按故障现象直接对号入座，照着官方诊断路径走。
3. **部署 AI agent：** 用 Agent Platform 系列技能（部署、评测飞轮、RAG Engine、模型微调、告警配置）把 agent 从 demo 变成可运维的线上服务。
4. **查账省钱：** GKE 成本分析 + 成本优化技能，查哪块在烧钱、怎么降配额，比人肉翻账单快得多。
5. **安全合规审计：** SecOps 系列技能（告警分流、威胁狩猎、事件调查、检测覆盖）+ IAM 排障与修复编排，agent 按官方流程查日志、审权限、堵缺口。

## 架构说明

Google 官方技能的架构是三层渐进披露（L1/L2/L3），也是 Agent Skills 规范的标准形态（Google Cloud 官方博客“Behind the scenes”系列）：

- **L1 元数据层：** SKILL.md 顶部的 YAML frontmatter（`name`、`description`、版本号等），agent 靠这段精简摘要做发现与路由——只读几十个词就决定要不要加载这个技能。
- **L2 核心指令层：** SKILL.md 正文，必须保持紧凑（500 行以内），写工作流总览、决策树和护栏规则。agent 被触发后才加载这一层。
- **L3 参考资料层：** 详细的 API 参考、schema、对照表放在 `references/` 目录（要求扁平结构、禁止链式引用：SKILL.md → 参考文件 → 另一参考文件这种“二跳”会被评审 agent 拦截，因为实测表明 agent 常常在第二跳前就停下了）。

```
用户需求
      │  agent 读 L1 frontmatter（name + description）做路由
      ▼
  命中技能 → 加载 L2 SKILL.md（<500 行：流程 + 决策树 + 护栏）
      │  需要细节时按需读 L3 references/（单跳、扁平）
      │  确定性操作 → 执行 scripts/ 里的脚本（非交互、--dry-run）
      ▼
  按官方做法执行：gcloud / BigQuery / GKE / Gemini API……
```

技能的生产流水线（官方博客公开）：作者提交改动 → CI/CD 触发 → 结构合规 → linter → 语义化版本检查 → 评估套件校验 → 链接校验 → AI 评审 agent → 人类专家批准 → 同步到 GitHub 公开仓库；每周一 lychee 全量扫外链防漂移。

官方架构图（L1/L2/L3 渐进披露白板图，Google Cloud 官方博客原图，已核实直链）：

![Google Agent Skills 的 L1/L2/L3 三层渐进披露架构（Google Cloud 官方博客原图）](https://storage.googleapis.com/gweb-cloudblog-publish/images/skills_progressive_disclosure_whiteboard.max-800x800.jpg)

仓库 README 本身没有架构图或流程图（README 为技能目录清单）；上图为官方博客介绍同一架构的原图。另附官方博客的星数增长曲线图（同源，已核实直链）：

![Google Agent Skills 星数增长曲线（Google Cloud 官方博客原图）](https://storage.googleapis.com/gweb-cloudblog-publish/images/google_skills_star_history_CVeg34U.max-800x800.png)

## 安装 / 使用方式

```bash
# 一行装好（按提示挑选技能、目标 agent、安装范围）
npx skills add google/skills

# 更新已装技能到最新版（可顺带清理过时技能）
npx skills update
```

插件形态（README 原文）：

```bash
# Claude Code
claude plugin marketplace add google/skills
claude plugin install <plugin>@google-plugins

# Codex
codex plugin marketplace add google/skills
# 再从 /plugins 浏览器里安装

# Antigravity CLI
agy plugin install https://github.com/google/skills/<plugin-path>
```

装好后直接对 agent 说需求即可，例如：“按官方做法帮我把这个服务部署到 Cloud Run”“这个 GKE 节点 NotReady 了，帮我排障”“用 BigQuery 优化这条慢查询”。gcloud 相关任务会先触发强制的 `gcloud help` 语法校验再执行。

---

## 源码与相关链接

- 仓库：https://github.com/google/skills
- 官方介绍（Google Cloud 博客）：https://cloud.google.com/blog/topics/developers-practitioners/behind-the-scenes-two-months-later-how-we-ship-google-agent-skills-like-products
- 许可证：Apache-2.0（仓库页实测，2026-11-10）
- 语言：Python 为主（仓库语言统计）；技能本体为 Markdown + 脚本；需 Node.js（npx 安装时）

## 抖音文案

- 标题：谷歌官方技能库，7 天涨 1800 星？
- 正文：Google 官方出的 190 多个 Agent Skills，一条命令装进你的 AI agent，干谷歌云的活全按官方做法来，gcloud 命令再也不瞎编。源码免费：github.com/google/skills。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #GoogleSkills #谷歌云

## YouTube 文案

- Title: Google's Official Skill Library — +1,800 Stars in 7 Days? | Top Skills Daily Ep. 18
- Description: Google's official Agent Skills: 190+ skills for Google Cloud, Gemini, GKE and BigQuery — one command installs them all, and your agent does Google Cloud work the Google way. The gcloud skill even forces a syntax check before any command. Source code: github.com/google/skills — install with: npx skills add google/skills
- Tags: #TopSkillsDaily #AIAgent #OpenSource #GoogleSkills #GoogleCloud

## 视频与发布

- X：未发 X
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-10）实测，星数会持续增长，请以仓库页面实时数据为准。*
