# 第 5 期 · SkillSpector（2026-10-28）

**源码仓库：** https://github.com/NVIDIA/skillspector
**分类：** 安全与审计
**推荐日期：** 2026-10-28

**一句话定位：** 一个“装 skill 之前先安检”的安全扫描器：回答一个问题——“这个 skill 装上机之前，到底安不安全？”

## 为什么选它

- **昨天刚登 GitHub Trending**：第三方评测（Digital Soul Hub，2026-10-27 发文）记录它**2026-10-27 当天在 GitHub Trending 在榜，当日 21,998 stars**；2026-10-28 仓库页面实测已涨到 **22,737 stars、1,970 forks**——一天之内又涨约 700 star，热度仍在爬升。
- **上周刚发新版**：最新 release 为 **v2.13.1，发布于 2026-10-23**（第三方评测 2026-10-27 核对；仓库共 19 个 release、1,713 次提交，维护非常活跃）。
- **切中当下最痛的点**：过去一个月 skill 生态大爆发（10-24 本栏目推荐的 Cloudflare security-audit-skill 连霸 trending 五天），大家都在往 agent 里装 skill，但 skill 是“带你的权限运行的指令 + 代码”——装之前没人验货。SkillSpector 正好补上“验货”这一环，和昨天的调研 skill、10-26 的知识图谱 skill 方向完全不同，不重复。
- **有实证研究背书，不是凭感觉喊“危险”**：它基于一篇 2026 年的实证论文《Agent Skills in the Wild》，对 42,447 个 skill 做大规模扫描得出数据（见下文）。

## 详细功能描述

SkillSpector 针对的是 skill 生态的一个结构性风险：**skill 以隐性信任运行、几乎未经审查**。你一条命令装进来的 skill，可能在 SKILL.md 里藏了提示词注入、可能偷偷外发数据、可能捆绑带漏洞的依赖——而 agent 会带着你的文件访问权、API key、shell 权限去执行它。SkillSpector 在安装前把它拆开验一遍：

1. **覆盖面广**：能扫 Claude Code、Codex CLI、Gemini CLI 的 skill 以及 MCP skill；输入可以是本地目录、单个 `SKILL.md`、Git 仓库 URL 或 zip 包。
2. **71 种漏洞模式、17 大类**：提示词注入（6 种）、反拒绝（3 种）、数据外发（4 种）、提权（3 种）、供应链（10+ 种）、过度授权（5 种）、输出处理、系统提示词泄露、记忆投毒、工具滥用、流氓 agent、触发器滥用、危险代码（AST 行为分析，9 种）、污点追踪（5 种）、YARA 签名（4 种）、MCP 最小权限（4 种）、MCP 工具投毒（4 种）。
3. **两阶段检测（见架构一节）**：先跑快速静态分析，再可选 LLM 语义复核——静态分析保证“宁可错杀不漏报”的高召回，LLM 负责结合上下文判断意图、给确认的发现加解释和置信度。
4. **实时漏洞库查询**：供应链检查（SC4）会拿 skill 声明的依赖名和版本去查 **OSV.dev** 的开源漏洞数据库（覆盖 PyPI、npm 数万条 advisory），无需 API key、一次批量查询、离线时自动切内置 fallback 列表。
5. **0–100 风险评分**：每次扫描给出风险分数、严重等级和处理建议，报告可输出终端、JSON、Markdown、SARIF 四种格式——SARIF 意味着能直接接进 CI 做门禁（超标就不让装、不让发布）。
6. **基线机制**：已知、可接受的发现可以写进基线文件“认领”，之后重扫只报**新增**问题，适合长期维护的 skill 仓库。
7. **批量扫描**：`contrib/batch_scan/` 可并行扫一整个 skill 目录，支持中日韩多语言检测，适合市场方、团队管理员批量验货。
8. **Agent 内集成**：提供 Pi 扩展、OpenCode 扩展（`/skillspector` 命令）和 MCP 服务器模式，可以在 agent 会话里直接喊它扫描；也可以作为 Python API 调用（LangGraph 工作流）。
9. **防自爆设计**：下载与解压有硬上限（单次摄入 100 MiB、zip 最多 10,000 个成员），超限直接失败关闭——扫描恶意 skill 时扫描器自己不能先被 zip 炸弹炸翻。
10. **研究数据（README 实测）**：42,447 个 skill 的数据集中，31,132 个被分析，其中 **26.1% 含漏洞、5.2% 疑似恶意**；带可执行脚本的 skill 出现漏洞的概率是纯文本 skill 的 **2.12 倍**。

**局限（照实说）**：它**不是沙箱**——只负责装前验货，不负责装后隔离，装了一个有问题的 skill 它拦不住运行时行为；静态分析看不懂图片里的文字、加密/编译内容和运行时行为；非英文内容可能漏报；LLM 复核默认要把 skill 文件内容发给配置的模型厂商（涉密 skill 请用 `--no-llm` 只做静态扫描；注意供应链检查即使 `--no-llm` 也会把依赖名发给 OSV.dev，不过那只是包名和版本，不是文件内容）；LLM 复核不能降低确定性发现的等级、也不能替代静态结论。

## 典型应用场景

1. **装任何第三方 skill 之前先验货**：从 GitHub、skills.sh、市场里看到一个心动的 skill，装之前跑一遍 `skillspector scan <仓库地址>`，先看风险分再决定装不装——相当于给 skill 生态装了个“杀毒软件”。
2. **团队统一 skill 白名单**：团队/公司内部维护一份允许安装的 skill 清单时，用批量扫描 + SARIF 接 CI 做门禁，超标的 skill 自动挡在门外，只把干净的放进清单。
3. **自己发布 skill 之前的自查**：写好一个 skill 准备开源或上架市场前，先自扫一遍，修掉误报式的高危模式（比如不必要的 `curl | sh`、过度宽泛的文件访问），避免被别人的扫描器打上“可疑”标签。
4. **审计已装的 skill 存量**：把 `~/.claude/skills/` 或团队共享目录批量扫一遍，看看过去几个月凭感觉装进来的 skill 里有没有埋雷的，顺带用基线机制把已知可接受的项认领掉。
5. **MCP 注册表变更监控**：用 `--mcp-registry` 模式对比两次注册表快照，新增/删除/变更的服务器身份一目了然，适合做市场或注册表的持续监控。

## 架构说明

仓库 README 里**没有现成的架构图或流程图**（只有 Python 版本和许可证徽章），故此处不附图，以下是按 README「How It Works」一节核实的文字架构：

```
待扫描的 skill（目录 / SKILL.md / Git URL / zip）
        │
        ▼
┌─ 摄入层（Ingest）─────────────────────────┐
│  解包 / 克隆到本地；硬上限防自爆：           │
│  单次摄入 ≤ 100 MiB，zip 成员 ≤ 10,000     │
│  超限直接失败关闭（fail closed）            │
└──────────────┬────────────────────────────┘
               ▼
┌─ Stage 1：静态分析（必跑）──────────────────┐
│  · 11 个静态分析器：正则模式匹配             │
│  · AST 行为分析：危险调用（exec / eval /     │
│    subprocess 等）                          │
│  · 污点追踪、YARA 签名                      │
│  · SC4 供应链检查：依赖名 + 版本 → OSV.dev  │
│    查已知 CVE（无 key、批量查询、离线 fallback│
│    、结果缓存 1 小时）                       │
│  特点：高召回（尽量不漏）、中等精度（有误报） │
└──────────────┬────────────────────────────┘
               ▼
┌─ Stage 2：LLM 语义分析（可选）──────────────┐
│  · 结合上下文判断每条发现的真实意图           │
│  · 确认的发现获得解释 + 更高置信度            │
│  · 绝不降低确定性发现的等级；未确认的发现打上  │
│    `llm-unconfirmed` 标签                   │
│  · 提示词自带防越狱保护，防止被恶意 skill     │
│    反向操纵复核过程                          │
└──────────────┬────────────────────────────┘
               ▼
┌─ 评分与输出 ────────────────────────────────┐
│  0–100 风险分 + 严重等级 + 处理建议           │
│  输出：终端 / JSON / Markdown / SARIF       │
│  基线文件可认领已知发现，重扫只报新增         │
└────────────────────────────────────────────┘
        │
        ├─→ 批量模式：contrib/batch_scan 并行扫目录
        ├─→ MCP 服务器 / Pi / OpenCode 扩展：会话内调用
        └─→ Python API：LangGraph 工作流 graph.invoke()
```

关键架构思想是“**静态打底、LLM 只做加法**”：确定性发现永远留在报告里，LLM 只能给确认的发现加解释、不能推翻或降级——这避免了“模型被 skill 里的注入话术说服、把真问题洗白”的经典失效；同时整个工具**从不执行被扫的 skill**，只做静态 + 内容语义分析，这是它敢自称“扫描器”而不是“沙箱”的边界。

**上游归属**：SkillSpector 是 NVIDIA Verified Skills 流水线的一部分——通过扫描、评估和签名的 skill 会发布到 NVIDIA skills catalog，相当于 NVIDIA 官方 skill 市场的“质检车间”。

## 安装 / 使用方式

```bash
# 方式一：uv 快速安装（仅 CLI）
uv tool install git+https://github.com/NVIDIA/skillspector.git

# 之后更新
uv tool update skillspector

# 需要 MCP 服务器模式时，安装时带 mcp extra
uv tool install 'skillspector[mcp] @ git+https://github.com/NVIDIA/skillspector.git'

# 方式二：从源码
git clone https://github.com/NVIDIA/skillspector.git
cd skillspector
uv venv .venv && source .venv/bin/activate
make install

# 方式三：Docker（不需要装 Python）
make docker-build
docker run --rm -v "$PWD:/scan" skillspector scan ./my-skill/ --no-llm
```

扫描示例：

```bash
skillspector scan ./my-skill/              # 本地目录
skillspector scan ./SKILL.md               # 单个文件
skillspector scan https://github.com/user/my-skill   # Git 仓库
skillspector scan ./my-skill.zip            # zip 包

# 输出报告
skillspector scan ./my-skill/ --format json --output report.json
skillspector scan ./my-skill/ --format sarif --output report.sarif  # 接 CI

# 只做静态扫描（内容不发给任何 LLM 厂商）
skillspector scan ./my-skill/ --no-llm
```

**前提要求**：Python 3.12+（或 Docker）；LLM 语义分析默认关闭时不需要任何 key，开启时需自配模型厂商 API key（如 Anthropic）。

---

*数据核对日期：2026-10-28；星数（22,737）、fork 数（1,970）、许可证（Apache-2.0）、创建时间（2026-03-21）、71 种模式 / 17 大类、两阶段架构、研究数据（42,447 / 31,132 / 26.1% / 5.2% / 2.12x）均为当日仓库页面实际核对；2026-10-27 在榜 trending、21,998 stars、v2.13.1（2026-10-23）为第三方评测（Digital Soul Hub，2026-10-27）实际显示，仅作热度对照。README 中无架构图/流程图，故本期不附图片，架构以文字说明为准。*

---

## 抖音文案

**标题**：你装的 AI 插件，可能正在偷你的 Key

**正文**：SkillSpector 是 NVIDIA 出的安全扫描器，装 skill 之前先验货：71 种漏洞模式、0–100 风险分，超标直接挡在门外。实测 4.2 万个 skill，26.1% 有漏洞——装之前先扫一遍，别让插件偷走你的 API Key。源码：github.com/NVIDIA/skillspector，开源免费。

**话题标签**：#TopSkills每日推荐 #AI智能体 #开源工具 #SkillSpector #AI安全

---

## YouTube 文案

**Title**: Your AI Plugins Might Be Stealing Your API Keys

**Description**: SkillSpector is NVIDIA's security scanner for AI agent skills. Scan before you install: 71 vulnerability patterns, a 0-100 risk score, and a hard block when a skill crosses the line. In a study of 42,000 skills, 26.1% had vulnerabilities. Source: github.com/NVIDIA/skillspector — free and open source.

**Tags**: #TopSkillsDaily #AISecurity #OpenSource #AIAgents #SkillSpector

## 视频与发布

- X：未发 X
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-10-28）实测，星数会持续增长，请以仓库页面实时数据为准。*
