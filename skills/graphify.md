# 第 3 期 · graphify（2026-10-26）

**源码仓库：** https://github.com/Graphify-Labs/graphify
**分类：** 搜索、数据与逆向
**推荐日期：** 2026-10-26

**一句话定位：** 一个把整个代码库（代码、文档、SQL、配置、PDF、图片、视频）变成一张可查询知识图谱的 agent skill：让 agent 查图而不是一遍遍 grep、逐文件读源码。

## 为什么选它

- **最新版本就在两天前**：仓库最新 release 为 **0.9.95，发布于 2026-10-24**（仓库页面实测；此前 0.9.92 为 10-16、0.9.88 为 10-12，迭代极快，累计 241 个 release）。
- **星数仍在快速爬升**：2026-10-26 仓库页面实测 **135,258 stars、12,908 forks**；对照 10-21 第三方核对的 131,248 stars，5 天约涨 4,000 stars。
- **本周仍在热门榜单**：2026-10-25 的“10 月第 4 周必看 GitHub 仓库”榜单（Medium）将其列入本周 5 个必看项目之一；此前 10 月初 GitHub Trending 消化也把它与 PageIndex 并列为“结构化检索取代向量检索”转向的代表。
- **与往期不重复**：10-24 推荐的是 Cloudflare 安全审计 skill，10-25 是可视化讲解 skill anatomy；今天换一个完全不同的方向——代码库知识图谱 / 上下文检索类，且是“CLI + skill”双形态的工具型项目。

## 详细功能描述

graphify 的核心主张是：**agent 理解旧代码的瓶颈不是生成能力，而是上下文检索**。它不做向量索引、不做 embedding，而是先把项目解析成一张真实的图，agent 再对图提问。

具体能做什么：

1. **一句话建图**：在 agent 里输入 `/graphify .`，它就扫描当前项目，产出三件东西——`graphify-out/graph.html`（浏览器里可点、可搜、可过滤的交互图）、`graphify-out/GRAPH_REPORT.md`（关键概念、意外连接、建议提问）、`graphify-out/graph.json`（完整图，随时可查、无需重读源码）。
2. **代码解析完全本地、确定性**：约 40 种语言用 tree-sitter AST 解析，不调 LLM、不出本机；文档、PDF、图片、视频/音频则走一道可选的语义 pass（用你助手自带的模型或配置的 API key）。这意味着代码图可以完全离线生成，且结果可复现。
3. **每条边都有出处标签**：边标记为 `EXTRACTED`（源码里明确写着，如 import、直接调用）、`INFERRED`（解析推断，如调用图第二遍解析）或 `AMBIGUOUS`（不确定，会在报告里标出待人工复核）。查 bug 时先信前者，这是它与“让 LLM 猜依赖关系”最大的区别。
4. **三种查图方式，替代 grep**：`graphify query "<问题>"`（按自然语言问题返回一个有界子图）、`graphify path "A" "B"`（两个概念之间的最短路径，如 `FastAPI --uses--> … --references--> ModelField`）、`graphify explain "<概念>"`（一个节点的来源文件、行号、度数与全部连接）。
5. **图分析开箱即有**：识别“上帝节点”（连接最多的核心概念）、用 Leiden 社区检测把图切成子系统、找 import 环、找“令人意外的连接”、按社区生成建议问题；还能一键生成 Markdown wiki（每个社区一篇 + 索引）、Mermaid 架构/调用流 HTML、导出 Neo4j / FalkorDB / Obsidian / SVG / GraphML 等格式。
6. **让助手“先查图”变成默认行为**：装好后可运行 `graphify claude install` 等命令写配置——在 Claude Code / Gemini CLI 这类支持 hook 的平台上，hook 会在搜索式工具调用（以及 Claude Code 的逐文件 Read/Glob）之前把助手推向查图；在 Codex / Cursor 等平台则靠 AGENTS.md / 规则文件写死“先查图”的指令。另有 `graphify watch`（文件改动自动重建）、git hook（提交时自动重建、提交后 `graphify update .`）、`graphify prs`（PR 看板：CI 状态、评审状态、按图做影响分析与合并顺序风险提示）。
7. **还能把外部资料并进同一张图**：`/graphify add <论文链接>` 抓论文、`/graphify add <YouTube 链接>` 转录视频并入图；多仓库可用 `graphify merge-graphs` 合并；团队可把 `graphify-out/` 提交共享，让所有人查同一份上下文。
8. **基准数据（仓库 BENCHMARKS.md，厂商自测，供参考）**：LOCOMO recall@10 为 0.497、建图 LLM 花费 0；LongMemEval-S 问答准确率 76%（与 dense RAG 持平）；ERPNext 跨工具关键事实覆盖 82.0%（grep/read 基线 70.8%）。这些是项目方自己的跑分，不宜当作第三方结论。

**局限（照实说）**：非代码的语义 pass 要花你自己的模型 token；社区命名在小模型上可能只是文件名堆砌（第三方实测：用 1.7B 本地模型跑 11 分钟未完成，代码图本身不受影响）；同名概念（如代码里的 `Client` 与文档标题 `Client`）会撞名，需用 `路径::符号` 形式消歧；PyPI 包名是 `graphifyy`（双 y），其他 `graphify*` 包均非官方，输错包名有装到山寨包的风险；大图默认只渲染 5,000 节点，超了会先出聚合社区视图。

## 典型应用场景

1. **接手陌生大仓库**：新入职 / 接手遗留系统时先 `/graphify .`，看交互图 + 报告里的上帝节点与社区划分，半小时摸清“谁依赖谁”，而不是先读 200 个文件。
2. **跨文件 debug 与影响分析**：改一个核心函数前先 `path` 查它连向哪里、改动会波及哪些调用方；提 PR 前用 `graphify prs --conflicts` 看哪些 PR 共享社区、合并顺序有没有风险。
3. **给 agent 省 token、省瞎猜**：日常让 Claude Code / Codex / Cursor 先查图再动手，避免它为找一个定义逐文件 grep、把上下文窗口烧在无关文件上；README 宣称的“省 80% token”系厂商说法，实测单次查询 628 token 对 13,659 token（第三方在 httpx 仓库上的个案）可作参考，不宜当作通用承诺。
4. **写文档与 onboarding 材料**：用 `--wiki` 直接从图生成一份按子系统分篇的 Markdown wiki，或导出 Mermaid 调用流 HTML 放进技术分享 / 评审材料。
5. **把论文、视频、文档并进代码上下文**：做调研时把相关论文 arXiv 链接、讲解视频加进图里，让 agent 回答时同时引用代码实现与外部资料，而不是各查各的。

## 架构说明

仓库 README 里**没有现成的、讲自身架构的流程图**（README 里的图是示例知识图谱，见下文）；但仓库自带 `ARCHITECTURE.md`，且该文档声明“测试会 import 其中提到的每个符号，文档不可能与代码脱节”。以下按该文档用文字讲清架构，不编造图片链接。

```
用户一句话：/graphify .（或 graphify query / path / explain）
        │
        ▼
┌─ Skill 层（agent 读到的入口：SKILL.md + 各平台安装脚本）──┐
│  graphify install：按平台写配置/hook/规则文件，让助手默认先查图 │
│  hook 平台（Claude Code / Gemini CLI）：搜索前触发，推向查图   │
│  指令文件平台（Codex / Cursor 等）：AGENTS.md / 规则文件写死   │
└──────────────────────────┬─────────────────────────────────┘
                           ▼
┌─ Python 库流水线（ARCHITECTURE.md 原文，单向、无共享状态）─┐
│                                                            │
│  detect() → extract() → build() → cluster() → analyze     │
│      → report.generate() → export.to_*()                   │
│                                                            │
│  detect.py：扫描目录，分组产出文件清单与词数统计             │
│  extract.py：tree-sitter AST 解析 → {nodes, edges}         │
│    每条边带 relation（calls/imports/inherits/uses…）与       │
│    confidence（EXTRACTED / INFERRED / AMBIGUOUS），         │
│    先经 validate.py 做 schema 校验才进 build                │
│  build.py：extraction dict → NetworkX 图                   │
│  cluster.py：社区检测（Leiden；无 leiden 包时回退 Louvain） │
│    图本身不被修改，只输出 {community_id: [node_id…]}        │
│  analyze.py：上帝节点、意外连接、建议问题、import 环、        │
│    新旧图 diff（无统一 analyze() 入口，是一组函数）          │
│  report.py：图 + 分析 → GRAPH_REPORT.md 文本                │
│  export.py：to_json / to_html / to_svg / to_obsidian /      │
│    to_graphml / to_canvas / to_cypher 等，一格式一函数       │
│  外围模块：wiki.py（按社区生成 wiki）、callflow_html.py      │
│    （Mermaid 调用流）、ingest.py（抓 URL 入库）、cache.py    │
│    （语义缓存）、security.py（URL/路径/标签校验）、serve.py   │
│    （MCP stdio / HTTP 服务）、watch.py（监听重建）            │
│                                                            │
│  各阶段之间只传普通 Python dict 与 NetworkX 图，不共享状态；  │
│  抽取器可按语言独立扩展（新语言 = 新 extract_<lang> + 后缀   │
│  注册 + tree-sitter 依赖 + fixture 测试）。                  │
└──────────────────────────┬─────────────────────────────────┘
                           ▼
        graphify-out/：graph.html + GRAPH_REPORT.md + graph.json
        （另可导出 wiki / Neo4j / FalkorDB / SVG 等）
        ▲ agent 后续查询全部命中这份已建好的图，不再重读源码
```

关键架构思想是“**解析与查询分离、证据与猜测分离**”：建图是一次性、确定性的本地解析，查询是廉价的图遍历；边上的 EXTRACTED / INFERRED 标签让 agent（和人）能区分“源码里写明的”与“工具推断的”，这是它敢号称“不用向量库”的底气。付费的 Graphify Cloud 是另一条线（常驻跨仓库图、形式化验证、Sentry/Jira 连接器），开源 CLI 本身不依赖它。

**示例图（仓库 README 首图，已核实的直链——注意：这是 FastAPI 代码库的示例知识图谱，不是 graphify 自身的架构图）**：

![FastAPI 代码库经 graphify 映射的知识图谱](https://raw.githubusercontent.com/Graphify-Labs/graphify/v8/docs/graph-hero.png)

> 图注：仓库 README 首图——FastAPI 代码库的交互式 graph.html：每个节点是一个概念，颜色是检测出的社区，整图可在浏览器里点击、过滤、搜索。另有一张路径查询演示动图（非架构图）：https://raw.githubusercontent.com/Graphify-Labs/graphify/v8/docs/demo-path.svg

## 安装 / 使用方式

```bash
# 前置：Python 3.10+，以及 uv（推荐）或 pipx
uv tool install graphifyy      # 注意：PyPI 包名是 graphifyy（双 y），命令仍是 graphify
graphify install               # 自动检测你的助手并注册 skill
```

然后在助手里说：

```
/graphify .                    # 为当前项目建图
/graphify query "鉴权是怎么连到数据库的？"
/graphify path "UserService" "DatabasePool"
/graphify explain "RateLimiter"
```

其他平台示例（README 原文）：Codex 用 `graphify install --platform codex`（并在 `~/.codex/config.toml` 的 `[features]` 下加 `multi_agent = true` 以支持并行抽取）；Cursor 用 `graphify cursor install`；Gemini CLI 用 `graphify install --platform gemini`；通用 Agent Skills 标准位置用 `graphify install --platform agents`。仅装给当前项目时加 `--project`。可选扩展按需加：`uv tool install "graphifyy[pdf]"`（PDF）、`"graphifyy[office]"`（docx/xlsx）、`"graphifyy[video]"`（视频转录）、`"graphifyy[mcp]"`（MCP 服务）、`"graphifyy[watch]"`（监听重建）等；卸载用 `graphify uninstall`（加 `--purge` 连 `graphify-out/` 一起删）。

**前提要求**：Python 3.10+；uv 或 pipx；macOS / Linux / Windows 均可。代码图完全本地、无需 API key；只有文档/图片/视频的语义 pass 需要你助手自带的模型或配置的后端 key。

---

*数据核对日期：2026-10-26；星数/fork 数、最新 release（0.9.95，2026-10-24）为当日仓库页面与实时浏览器核对；10-21 星数为第三方页面实际显示，仅作涨幅对照。*

## 视频与发布

- X：未发 X
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-10-26）实测，星数会持续增长，请以仓库页面实时数据为准。*
