# 第 46 期 · icm-architect（2026-12-08）

**源码仓库：** https://github.com/RinDig/icm-architect
**分类：** 编程提效与方法论
**推荐日期：** 2026-12-08

**一句话定位：** 文件夹就是智能体的架构——不用多智能体框架，一个 agent 在对的时间读对的文件，就能顶一个框架的活。

## 为什么选它

- **本周涨幅榜第 2：** hotskills.dev 本周涨幅榜（2026-12-08 00:56 UTC 抓取，按 7 天 star 增速排名，7 天至 12 月 7 日）将其列为第 2 名，▲324 位：★ 约 8.6k，**+258.3% / 7 天**，是本周涨得第二快的 agent skill（榜首是上期第 45 期 Visualize，+587.1%）。
- **8,821 星、819 forks：** GitHub 仓库页实测（2026-12-08 00:56 UTC）：**8,821 stars、819 forks、124 watchers**；建仓 2026-07-18，13 次提交，当前 commit 8bc2f56，0 个 release。
- **单日新增 2,723 星：** Medium 专栏 "Day 298"（2026-12-07）统计：当日 7,445 星，**+2,723 星 / 单日**，称其为 "today's fastest climber"；按 +258.3% 倒推，一周前约 2,400 星 → 12 月 7 日约 8,600 星 → 12 月 8 日实测 8,821 星，增速还在加快。
- **领域全新：** 前 45 期没有"方法论 / 工作空间架构"类 skill；与第 22 期 Superpowers（开发方法论框架）、第 23 期 ECC（agent harness）不同，这一个不写编排代码——它用文件夹结构本身代替编排，是"结构即架构"的路线。
- **有论文背书：** 方法出自 arXiv 论文《Interpretable Context Methodology: Folder Structure as Agent Architecture》（Van Clief & McDermott，arXiv:2603.16021，2026 年 3 月 17 日提交，28 页、5 图、2 表、54 篇参考文献），MIT 协议开源；另有参考实现仓库与配套模板，方法论不是凭空来的。

## 详细功能描述

icm-architect 解决的问题是：多智能体框架（CrewAI、LangGraph、AutoGen 这类）要写编排代码、管状态、接记忆，搭起来重、换模型难、出错了难定位。它反过来——**用文件夹结构代替编排代码**：编号文件夹管顺序，层级管上下文范围，纯 Markdown 文件管状态；一个 agent 在对的时间读对的文件，就做了多智能体框架的活；人打开任意文件夹，就能看到系统处在什么状态。

- **一句话核心：** "Build workspaces where the folder structure does the orchestration."（建一个文件夹结构自己会编排的工作空间。）
- **两种模式：**
  - **Build（新建）：** 从你描述的过程、想法或问题里提取已有的结构（有哪些阶段、在哪检查、什么稳定、什么每轮都变），选一种形态，搭出能承载它的最小工作空间。
  - **Restructure（改造）：** 审计一个现成文件夹、仓库或笔记库，把每个文件分类，找出谁在引用它，先给迁移地图请你批准，再搬家并验证。
- **三个基本构件（三原语）：** **Sequence（序列）**——编号文件夹，每步的 `output/` 就是下一步的输入；**Shelf（书架）**——一摞同形状的文件，都从同一个模板复制出来；**Catalog（目录）**——只向下指路、不存内容的小文件（`AGENTS.md`、`CONTEXT.md`、生成的索引或图）。五种形态都是这三者的配方，可以互相嵌套。
- **五种形态：** **Pipeline（流水线）**——同样的步骤反复跑，每次出一个交付物；**Record library（记录库）**——一条条攒的记录（人、客户、会话）；**Knowledge bundle（知识包）**——产品就是知识本身（某人的思考方式、讲座/脚本/文档的思想底料），可从访谈与研究转录里建，每句引用都对过源头；**Context map（组织地图）**——团队、流程、数据之间用 `consumes:` / `produces:` 连起来；**System map（系统地图）**——名词与动词的书架 + 影响索引，供后续 agent 编辑代码树。
- **十条不变量（每座工作空间都遵守）：** 一文件夹一件事；入口文件 `AGENTS.md` 小而稳定（约 60 行以内，只管指路、不存内容）；编号即顺序（`01_`、`02_`……）；每个工作文件夹都有一份合同 `CONTEXT.md`（读什么、做什么、写什么、怎么检查）；工厂与产品分开（稳定的规则/口吻/模板放一处，每轮新的产出放另一处）；**每步结束都有检查**（人、脚本或小模型；非人工检查要把 `check.md` 写在产出旁边，第一行 `pass` 或 `fail: <原因>`，失败就停在当场）；每步只读当步需要的东西（合同加输入约 8,000 token 以内，防患于未然、不靠压缩）；纯文本、可链接、可查询（Markdown + YAML frontmatter，一个事实只有一个家，链接胜过复制）；状态长在磁盘上（存在什么、就是什么状态）；新工作单元靠复制模板，不从空白页开始。
- **走查测试（walk test）：** 验收标准是一个"失忆的 agent"只看文件就能干活——打开根目录，读入口文件加最多两个文件，能回答"我在哪、当前任务去哪"；任挑一个工作文件夹，合同写清了输入、任务、产出与检查；状态完全能从磁盘上的东西说清；没有路由文件在偷偷存内容；没有事实存在于两处；`python -I _tools/links.py` 通过（链接与合同输入全部能解析）；一份合同加输入不超过约 8,000 token；每处破例都在破例处写明了原因。
- **改造模式的五类分流：** Catalog（身份与路由，进 `AGENTS.md` 与索引）、Contract（步骤怎么干，进 `CONTEXT.md`）、Factory（稳定参考，进 `_shared/`）、Product（当轮产物，进某步的 `output/` 或记录文件夹）、Dead（过时、重复、被取代，进 `_archive/`、永不直接删除）；搬家前先查清谁在引用它（工作空间内链接、兄弟 `../` 路径、符号链接、工作空间外的仓库/配置/定时任务/agent 配置），有活引用的文件先留住，或在同一次改动里把所有引用一起改掉；搬家是"复制、核对、再删"（核对文件数与内容哈希），删掉的原位置留一个链接。
- **自带工具：** `scripts/` 里是可选的纯标准库 Python 3 脚本，工作空间复制到 `_tools/` 后用：检查链接与输入路径能否解析、把一个或多个工作空间画成一张交互图、生成索引、逐句核对引用与源头。没有 shell 的 agent 可以跳过脚本。
- **它不会做的事（SKILL.md Guardrails 明说）：** 实时多 agent 协作、高并发多用户服务、流水线中途的自动分支，确实需要框架代码；ICM 面向的是顺序的、带检查的、可重复的工作——大部分知识工作，但不是全部。以及：不要过度结构化——先聊天、再保存的提示词或 skill、最后才是文件夹加一个 agent；只做两次的事不值得建工作空间。
- **支持的 agent：** 遵循 Agent Skills 开放标准，任何能读 `SKILL.md` 的 agent 都能用：Codex、Gemini CLI、Hermes Agent、Claude Code、Cursor、GitHub Copilot 等；也可以把文件夹直接交给任何模型，说一句 "use this skill"，或粘贴 `SKILL.md` 再按它指引逐个读文件。
- **安装量参考：** skillzs.dev 显示 326 次安装（`npx skills add` 渠道）。

## 典型应用场景

1. **把重复流程变成 agent 能跑的流水线：** 每天的选题 → 调研 → 写稿 → 配图 → 发布，一句话 "build me a workspace for X"，得到编号文件夹 + 每步合同 + 检查点，agent 照着跑。
2. **收拾乱了的旧仓库 / 笔记库：** 一个攒了两年的 Obsidian 库或项目文件夹，先盘点、五类分流、迁移地图批了再搬，搬完走查测试验收，不再怕改崩引用。
3. **把访谈与研究变成讲座底料：** Knowledge bundle 形态，从转录与论文里抽结构，每句引用都对过源头，直接长成讲座、脚本或文档的思想库。
4. **给团队画一张组织地图：** Context map 形态，团队、流程、数据用 consumes/produces 连起来，新人或新 agent 打开地图就知道"改动会波及谁"。
5. **给代码树建一张系统地图：** System map 形态，名词与动词的书架 + 影响索引，后续 agent 改代码前先查"这一改会 hit 什么"，再动手。

## 架构说明

README 里没有内嵌的独立架构图文件（架构以三原语 + 五形态 + 十不变量的文字方法呈现）；架构以下述结构转写，核心是 README 与 SKILL.md 自述的"三原语 + 五形态 + 合同 + 检查 + 走查测试"结构，未编造图片链接。案例卡用核实过的 SKILL.md 真实改造流程数据。

```
你的一句话（"ICM this" / "build me a workspace for X" / "structure this for agents"）
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Build 模式：从对话里提取已有结构 → 选形态 → 搭最小工作空间            │
│ Restructure 模式：盘点 → 找隐藏形态 → 五类分流 → 迁移地图批准 → 搬家   │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 三原语（Three primitives）                                          │
│ Sequence 序列：编号文件夹 01_、02_……，上步 output/ 是下步输入            │
│ Shelf 书架：一摞同形状文件，都从同一模板复制                             │
│ Catalog 目录：只指路、不存内容（AGENTS.md / CONTEXT.md / 索引 / 图）      │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 五形态（Forms：三原语的配方，可嵌套）                                    │
│ Pipeline 流水线 · Record library 记录库 · Knowledge bundle 知识包       │
│ Context map 组织地图 · System map 系统地图                               │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 合同层：每文件夹一份 CONTEXT.md（输入 / 过程 / 输出 / 检查）               │
│ 入口 AGENTS.md（约 60 行，只路由）；工厂 _shared/ 与产品 output/ 分开        │
│ 检查层：每步结束都有检查（人 / 脚本 / 小模型），fail 就停在当场               │
│ 验收：walk test（失忆 agent 只看文件就能定位、行动、汇报状态）               │
│ 工具：_tools/ 里的 Python 脚本（链接检查、画交互图、生成索引、核对引用）       │
└──────────────────────────────────────────────────────────────┘
        ▲
        │  方法来源：Interpretable Context Methodology
        │  （Van Clief & McDermott，arXiv:2603.16021）
        └──────────────────────────────────────────────────────
```

- **四层：** 第一层是"模式层"（新建或改造）；第二层是"三原语层"（序列、书架、目录）；第三层是"形态层"（五种配方，可嵌套）；第四层是"合同与检查层"（CONTEXT.md、AGENTS.md、每步检查、走查测试）。
- **技术栈（README / SKILL.md 自述）：** 纯文件夹 + Markdown + YAML frontmatter；`AGENTS.md` 入口；可选 Python 3 标准库脚本（`_tools/`：链接检查、交互图、索引生成、引用核对）；不依赖任何一家厂商的工具。
- **关键不变量：** 一文件夹一件事；编号即顺序；每步都有合同；工厂与产品分开；每步结束都有检查；每步只读当步需要的东西（约 8,000 token）；一个事实只有一个家；状态长在磁盘上；新单元靠复制模板。
- **信任边界：** 实时多 agent 协作、高并发多用户服务、流水线中途自动分支，仍需要框架代码；方法本身是论文 + skill 包装，未声称有对照实验背书（第三方文章亦指出论文作者承认"没有对照证据表明它比一次长对话更好"）；只做两次的事不值得建工作空间。
- **热度证据：** star-history 增长曲线直链实测返回 403（api.star-history.com 当日限流），本次未附图；热度数字以 hotskills.dev 榜单、GitHub 仓库页实测与 Medium 专栏为准（见"为什么选它"）。

## 安装 / 使用方式

```bash
# Claude Code
git clone https://github.com/RinDig/icm-architect.git ~/.claude/skills/icm-architect

# Codex（或项目内 .agents/skills/）
git clone https://github.com/RinDig/icm-architect.git ~/.agents/skills/icm-architect

# 或用 skills CLI（一行安装）
npx skills add https://github.com/rindig/icm-architect --skill icm-architect

# 常用问法：
# "ICM this" / "structure this for agents" / "build me a workspace for X"
# "map this repo" / "audit this folder" / "what would a change hit"
```

- **前置要求：** Claude Code、Codex、Gemini CLI、Hermes Agent、Cursor、GitHub Copilot 等任一（或任何能读文件的模型）；文件夹名必须保持 `icm-architect`（skill 名须与文件夹名一致）；Python 3（可选，仅用于 `_tools/` 脚本）。
- **使用步骤：** 克隆到 agent 的 skills 文件夹 → 对 agent 说一句 "ICM this"（新建）或 "audit this folder"（改造）→ 回答几个问题（重复单元是什么、走一遍流程、在哪检查、什么每轮不变、"完成"长什么样）→ 得到编号文件夹 + 合同 + 检查点的工作空间 → 按走查测试验收。
- **注意：** 一份 `~/.agents/skills/` 里的拷贝同时服务 Codex 与 Gemini CLI，Hermes 可在配置里指向它；Claude 应用端是把文件夹打 zip 后在 Customize → Skills 上传；不要为只做两次的事建工作空间；改造前先确认工作空间有备份或版本控制。

## 源码与相关链接

- 源码仓库：https://github.com/RinDig/icm-architect
- 作者：RinDig
- 出品方：个人维护（方法论文作者：Jake Van Clief & David McDermott）
- 许可证：MIT
- 实测参考：GitHub 仓库页 https://github.com/RinDig/icm-architect（2026-12-08 00:56 UTC：8,821 stars、819 forks、124 watchers；建仓 2026-07-18T14:11:04Z；13 commits；当前 commit 8bc2f56；0 个 release）；近 7 天热度：hotskills.dev 本周涨幅榜（2026-12-08 更新）：第 2 名（▲324）、+258.3% / 7 天；Medium 专栏 "Day 298"（2026-12-07）：当日 7,445 星、单日新增 2,723 星、"today's fastest climber"；星数轨迹：一周前约 2,400 星（按 +258.3% 倒推）→ 2026-12-07 约 8,600 星（hotskills）→ 2026-12-08 实测 8,821 星；状态：持续维护（13 次提交，小而精的单 skill 仓库）

## 抖音文案

- 标题：不用多智能体框架，一个文件夹就够了
- 正文：icm-architect 是个把文件夹变成智能体架构的 skill：编号文件夹管顺序、层级管上下文、Markdown 文件管状态，一个 agent 在对的时间读对的文件，就顶一个多智能体框架。一周涨了 258%，已经 8,821 星，源码在 RinDig/icm-architect。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #文件夹即架构
- 发布由用户手动操作。

## YouTube 文案

- Title: Folders Are the Agent Architecture
- Description: icm-architect turns any process, idea or problem into an ICM workspace: numbered folders carry the sequence, hierarchy scopes context, plain Markdown carries state — one agent reading the right file at the right moment does the work of a multi-agent framework. Up 258% this week, 8,821 stars. Source: RinDig/icm-architect.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #AgentArchitecture
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2130110699409899638)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-08 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-08）实测，星数会持续增长，请以仓库页面实时数据为准。*
