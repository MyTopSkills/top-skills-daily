# 第 35 期 · Auto Ontology（2026-11-27）

**源码仓库：** https://github.com/NVIDIA/auto-ontology
**分类：** 搜索、数据与逆向
**推荐日期：** 2026-11-27

**一句话定位：** 给 agent 的数据库装一本“业务词典”——先把“营收、订单、客户”这些业务概念对到真实的表和列，再让 agent 写 SQL，答得出才答，答不出就直说。

## 为什么选它

- **1.5 万星，还在加速涨：** GitHub 仓库页实测（2026-11-27 00:56 UTC）：**15,044 stars、1,360 forks**，Apache-2.0 许可证；建仓 2026-04-27，1,555 次提交。11 月 9 日第三方统计为 10,544 星、当周涨 9,327 星（GitHub Trending 周榜数据），18 天又涨约 4,500 星。
- **两项 text-to-SQL 榜单第一：** README 顶部挂着 BEAVER 与 BIRD-Interact 两个排行榜的 #1 徽章——这两个榜测的都是交互式追问、含糊提问下 text-to-SQL 问答的准确率，正是 agent 查数最容易翻车的地方。
- **新近发布：** 2026 年 10 月 21 日在 GTC Berlin 上作为 Agent Knowledge Foundation 的一部分发布，11 月 1 日开源；11 月 3 日登上 Hacker News 首页，一天后约 3,570 星（AgentsPulse 统计）。LinkedIn、Marktechpost 等社区 11 月 2–8 日集中讨论。
- **新角度：** 往期多是“让 agent 更会写代码/更会干活”的技能，Auto Ontology 补上的是“让 agent 查数不出错”——数据分析场景里，SQL 能跑通不等于数字是对的，它盯的是答案的语义正确性；且它自带 3 个官方 agent skill（setup / management / query），属于 agent skills 生态的新成员。
- **出品方分量：** NVIDIA 出品；同属一个系列的 SkillSpector 是本系列第 5 期。

## 详细功能描述

Auto Ontology 解决的问题是：agent 能连数据库、能写出可执行的 SQL，但它不知道“营收”到底指哪一列、两张表之间该怎么连、同一个指标在不同系统里是不是一个意思。SQL 写对了、数算错了，不会报错，只会悄悄给一个看似合理的错答案。它的思路是：在数据库和 agent 之间加一层本体（ontology）——一张经过治理的、从业务概念到真实数据的共享地图。

- **Discover（发现，自动生成本体）：** 从源库元数据自动起草本体：读表、列、键、视图与查询历史；逐表画像、找外键候选与桥接表、写列描述、给业务术语命名；跨表把同构 schema 归成术语族，只保留经数据验证的推断连接；再从查询历史里挖 SQL 属性（如毛利率、滚动合计）。结果存在 Postgres + pgvector 里，可按 Apache Ossie 标准导入导出为 YAML。
- **Ground（锚定，统一口径）：** 每个业务概念（术语）带描述与同义词，对到具体表列；SQL 属性是经过评审的表达式（如毛利），全组织复用同一份算式，同一个指标每次都按同一种算法算；跨系统定义不一致时做调和。
- **Validate（验证，答前先验）：** 先拿真实问题试跑草稿：`check_answerable` 判断本体能不能覆盖这个问题；答问时把生成的 SQL 与检索到的定义逐项核对，附 SQL 与步骤一起返回；出错把报错还给模型去修。数据里没有的东西直接拒答，不编数。
- **Expose（开放，三种接法）：** 任何 agent 框架都能通过 MCP（只读工具，FastMCP，端口 3003）、CLI 或 REST API 用它；另有 Next.js 网页聊天界面（端口 3000）。三个官方技能分工明确：`nvidia-ontology-setup`（安装、接源、编译、就绪验证）、`nvidia-ontology-management`（检查、建模、认证、导入导出、发布）、`nvidia-ontology-query`（提问并验证 SQL、行与答案）。
- **Learn（学习，越用越准）：** 认证过的修正与使用情况会折回本体，共享上下文随使用改进；专家在 UI 里认证术语、描述与 SQL 属性，认证过的元素打上已评审标记。
- **问答循环（retrieve → run_sql → submit）：** 推理模型每次只调一个工具：`retrieve` 按含义与名称检索业务概念、列含义与已命名计算；`run_sql` 看存储值或试跑草稿，跑之前先按目录核对表名列名；`submit` 交最终查询与解释，查询经检查后执行。除了 `predict`（预测问题，走 KumoRFM）外，没有任何工具会调语言模型。
- **11 个数据源：** PostgreSQL、MySQL、Databricks、Snowflake、ClickHouse、Trino、Google BigQuery、Apache Kyuubi、HeavyDB、DuckDB、SQLite。
- **模型可换：** 四个模型角色默认走 NVIDIA NIM（推理/非推理均为 `nvidia/nemotron-3.5-lightning-30b-a3b`，embedding 为 `nvidia/nemotron-3.5-embed-1b`，rerank 为 `nvidia/nemotron-3.5-rerank-8b`），也可指向任何 OpenAI 兼容端点。
- **一张提醒（第三方代码审读的保留意见）：** 独立审读（icorer，2026-11-04 读码）指出，认证目前更多是展示用的标记，而非查询路径上的硬门禁——“专家认证过”不等于“未认证的定义会被挡下”。用它做生产问答时，认证流程要靠团队制度兜底，不能只看徽章。

## 典型应用场景

1. **业务方直接问数：** 销售负责人在聊天框里问“宾州 6 月那款寿司 U 盘卖了多少营收”，agent 对上本体术语、自己连表出数，还把 SQL 和步骤贴出来供核对，不用再等数据团队排期。
2. **多库口径打架时统一定义：** “营收”在订单库与财务库里算法不同，本体里只留一份评审过的定义，全公司问到的都是同一个数。
3. **财务与审计要可追溯：** 每个答案都带 SQL、步骤与来源表列，数字从哪来、怎么算，一路可查。
4. **防止 agent 编数：** 问到数据里没有的东西（如没有广告花费数据却问广告回报率），agent 先判覆盖度、直接说算不出来并给出能算的替代问题，而不是编一个数交差。
5. **给 Cursor / Claude Desktop 安全接企业库：** MCP 服务只读、按用户权限跑，agent 只能问、不能改，适合把企业数据库开放给 coding agent 做只读分析。

## 架构说明

README 里没有内嵌的架构图片（实测 2026-11-27），但 README 内含一段 Mermaid 流程图与一张组件表，并配有语义图谱截图与聊天截图。架构按下述流程图转写，未编造图片链接。

```
客户端（浏览器 Web UI / 脚本 REST API / MCP 客户端：Cursor、Claude Desktop…）
        │                       │
        ▼                       ▼
┌─────────────────┐   ┌──────────────────────────────┐
│ Web 应用、认证、  │   │ MCP 服务：只读工具 (FastMCP)   │
│ API 网关 Next.js │   │ 端口 3003                     │
│ 端口 3000        │   └──────────────┬───────────────┘
└────────┬────────┘                  │ 公共 API
         ▼                           ▼
┌─────────────────────────────────────────────────────┐
│ 私有网络                                              │
│  后端：text-to-SQL agent、目录与本体 API (FastAPI，端口 3001) │
│  摄取与语义编译服务 (FastAPI，端口 3002)               │
│  Postgres + pgvector：应用数据、目录、本体、向量 (5432) │
└─────────────────────────────────────────────────────┘
        │                │                    │
        ▼                ▼                    ▼
  源数据库（11 个连接器）  模型端点（NVIDIA NIM 或 OpenAI 兼容）  Vault（可选，存连接凭证）/ KumoRFM（可选，预测）
```

- **两阶段：** 第一阶段生成本体（摄取服务读元数据 → 起草 → 人认证）；第二阶段用本体答问（后端 agent 按 retrieve → run_sql → submit 循环出数）。
- **本体回答六个问题：** 是什么意思（概念 Concept）、在哪（映射 Mapping：术语对到表列）、怎么连（关系 Relationship：含桥接表的 join）、怎么算（度量 Metric：评审过的 SQL 属性）、从哪来（血缘 Lineage：每个答案附 SQL）、该不该用（认证 Certification：专家评审标记）。
- **信任边界：** 浏览器与 API 客户端走 3000 端口的 Web 应用；MCP 客户端走 3003 端口的只读服务，调同一套公共 API；后端 3001 与摄取 3002 应放在私有网络（摄取服务的 ingest/delete/reset/compile 端点自身无鉴权）。
- **模型分工：** 推理模型跑答问 agent 与 `check_answerable`、建本体、检 PII；embedding 模型做 pgvector 索引与问题匹配；rerank 模型在编译期挑桥接表 SQL 属性的归属术语。

## 安装 / 使用方式

```bash
# 快速上手（Docker Compose，对照微软示例销售库 Wide World Importers）
git clone https://github.com/NVIDIA/auto-ontology.git && cd auto-ontology
cp .env.example .env
# 在 .env 里填 NVIDIA API key（nvapi-...，见 build.nvidia.com）与各服务密码
docker compose up -d --wait postgres
# 另克隆 auto-ontology-eval 种子库，导入示例数据（见 README Quickstart 第 2 步）
docker compose up -d --build
# 打开 http://localhost:3000 登录，Settings → Semantic Compilation 开启语义编译，
# 等提示 Semantic compilation is ready 后，在 Chat 里直接提问

# 给 agent 接 MCP（只读工具，端口 3003）
AUTO_ONTOLOGY_API_URL=http://localhost:3000 \
  uvx --from "git+https://github.com/NVIDIA/auto-ontology.git#subdirectory=mcp" auto-ontology-mcp
# Cursor：~/.cursor/mcp.json 里加 "auto-ontology": {"url": "http://localhost:3003/mcp"}

# 给 coding agent 装三个官方技能（经 nvidia/skills 目录镜像）
npx skills add nvidia/skills
# 技能：nvidia-ontology-setup（安装/接源/编译）、
#      nvidia-ontology-management（建模/认证/发布）、
#      nvidia-ontology-query（提问并验证 SQL 与答案）
```

- **前置要求：** Docker（含 Compose v2）、uv、一个 NVIDIA API key（`nvapi-...`）；生产部署走 Helm，见仓库 `DEPLOYMENT.md`。
- **在 agent 里用：** 装好技能后直接问“宾州 6 月那款寿司 U 盘的营收是多少”，或让 agent 先跑 `check_answerable` 判断问题能不能答；MCP 是只读的，写操作（建模、认证、发布）走 Web 界面或 REST API。
- **注意：** 后端 3001 与摄取 3002 端口应放在私有网络；首次使用按 README Quickstart 走一遍示例库（约 5 步），确认编译就绪后再接自己的库。

## 源码与相关链接

- 源码仓库：https://github.com/NVIDIA/auto-ontology
- 官方技能目录（镜像）：https://github.com/nvidia/skills（`npx skills add nvidia/skills`）
- 架构与流水线文档：https://github.com/NVIDIA/auto-ontology/blob/main/docs/architecture.md
- 作者 / 出品方：NVIDIA
- 许可证：Apache-2.0（仓库页实测，2026-11-27）
- 实测参考：GitHub 仓库页 https://github.com/NVIDIA/auto-ontology（2026-11-27 00:56 UTC：15,044 stars、1,360 forks；建仓 2026-04-27；1,555 commits；1 release）；周涨星数据：pixeltapes 2026-11-09 统计（10,544 星、当周 +9,327 星）；发布与 HN 热度：AgentsPulse（2026-10-21 GTC Berlin 发布、11 月 1 日开源、11 月 3 日登 HN 首页、次日约 3,570 星）；第三方代码审读保留意见：icorer（2026-11-04）

## 抖音文案

- 标题：agent 算出的营收，你敢直接信吗？
- 正文：Auto Ontology 是 NVIDIA 开源的语义层：先把“营收、订单”这些业务词对到真实表和列，再让 agent 写 SQL，答得出才答、答不出就直说。1.5 万星，两项 text-to-SQL 榜单第一，源码在 NVIDIA/auto-ontology。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #TextToSQL
- 发布由用户手动操作。

## YouTube 文案

- Title: Your Agent's Revenue Number Is Wrong. This Fixes It.
- Description: Auto Ontology is NVIDIA's open-source semantic layer for data agents: it maps business concepts like revenue and orders to real tables and columns before the agent writes a single line of SQL — and says so when a question can't be answered. 15K stars, #1 on the BEAVER and BIRD-Interact leaderboards. Source: NVIDIA/auto-ontology.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #TextToSQL
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2126123343489208610)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-27）实测，星数会持续增长，请以仓库页面实时数据为准。*
