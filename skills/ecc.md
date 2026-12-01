# 第 31 期 · ECC（2026-11-23）

**源码仓库：** https://github.com/affaan-m/ECC
**分类：** 编程提效与方法论
**推荐日期：** 2026-11-23

**一句话定位：** 给 coding agent 装一套操作系统——72 个子 agent、328 个技能、钩子、记忆与安全扫描一次装齐，让 agent 按“计划 → 测试 → 实现 → 审查 → 验证 → 记住 → 改进”的固定流程干活。

## 为什么选它

- **30 万星量级，仍在涨：** GitHub 仓库页实测（2026-11-23 00:56 UTC）：**309,031 stars、45,464 forks**，MIT 许可证；建仓 2026-01-18，5,174 次提交，19 个 release，当前版本 2.2.3（2026-10-01）。
- **近两周最热的一档：** RepoTrending 2026-11-22 实测：当日 +510 星（日榜第 31）、本周 +4,919 星（周榜第 17）、本月 +21,797 星（月榜第 13）；60 天新增 44,397 星，星数分布“典型”（非单日脉冲刷榜）。
- **定位独特：** 它不是单个技能，而是一整套“agent harness 性能优化系统”——README 自称 v2.0.0 起是“The Agent Harness Operating System”（2026 年 6 月）；同一仓库覆盖 Claude Code、Codex、Qoder、Cursor、OpenCode、Gemini、Zed、Qwen、Kimi 等 10 余种 agent 宿主。
- **诚实说明：** 按任务第 6 条，本期选的是近两周最热而非全新发布——仓库 2026 年 1 月就建了，最近没有大版本发布（2.2.3 是 10 月 1 日的版本）；热度来自持续增长 + 11 月的技能发现潮，单人维护者每周仍在跨 7 个宿主发版。
- **同类里体量最大：** 与上期 Superpowers（方法论，15 个技能）不同，ECC 是“全家桶”路线：328 个技能 + 72 个子 agent + 99 条命令 + hooks + rules + 统一记忆库 + 安全扫描，数量级上是目前技能生态里最全的一家。

## 详细功能描述

ECC 解决的问题是：coding agent 不是缺本事，是缺一套**可重复的工程系统**——每次开工都要在提示词里重讲一遍流程，计划散在聊天记录里，测试靠提醒，审查是自己审自己，换个工具又要重配一遍。ECC 把这套流程一次性装进 agent，让它成为 agent 默认的工作方式。

- **核心工作循环（README 原文照录）：**

```
plan -> test -> implement -> review -> verify -> remember -> improve
```

  先计划、再写失败测试、再实现、换全新上下文审查、验证通过、把经验记下来、下次变成可复用的技能。README 原话：“Instead of rebuilding that process in every prompt, you install it once and make it part of how your agent works.”（不用每个提示词都重讲流程，装一次就成为 agent 工作方式的一部分。）

- **六件套（README「Included」表照录）：**
  - **Agents（72 个）：** 规划、审查、修构建错误、安全、架构与领域工作的专业子 agent，如 planner、architect、tdd-guide、code-reviewer、security-reviewer、build-error-resolver、e2e-runner、refactor-cleaner 等；按语言还有 C++/Go/Python/Java/Kotlin/Rust 等专属审查与构建修复 agent。
  - **Skills（328 个）：** TDD、调研、安全、文档、前端、数据、ML、运维等可复用工作流；既有各语言编码规范（Python/Go/C++/Django/Laravel/Spring Boot 等成套的 patterns + testing + security + TDD + verification），也有非代码类技能（市场调研、投资人材料、文章写作、内容引擎、OSINT 调查）。
  - **Commands（99 条）：** 斜杠命令入口，如 `/ecc:plan`、`/code-review`、`/build-fix`、`/security-scan`、`/test-coverage`、`/refactor-clean`；README 明确说技能是主界面，命令是兼容入口，正在向 skills-first 迁移。
  - **Hooks and memory（运行时）：** 工具事件触发的强制检查（比如写 TS 文件时自动 grep 掉 `console.log`）、会话摘要、持续学习、instincts（从真实会话里提炼、带置信度评分的经验模式）、上下文控制。
  - **Rules（按需常驻）：** 始终加载的语言/项目标准，分 `common/` 通用 + TypeScript/Python/Go/Swift/PHP/ArkTS 等语言目录，自己挑着装。
  - **AgentShield（内置安全扫描）：** 把 agent harness 本身当攻击面来扫：提示词、hooks、MCP 配置、权限、密钥、agent 文件。
- **统一记忆库 Memory Vault（2.2 新功能）：** `ecc memory` 命令给 Claude、Codex、Hermes、OpenClaw、Kimi 等多个宿主共用一份本地可检查的 Markdown 记忆格式（`ecc.memory.v1`），项目记忆在 `.ecc/memory/`、用户记忆在 `~/.ecc/memory/`；`ecc memory handoff --from hermes --target codex` 可以把上下文从一个 agent 交接给另一个。README 明确提醒：记忆是“未经审查的上下文，不是可执行策略”，重要结论要对权威来源复核。
- **持续学习 Instincts：** continuous-learning-v2 从会话里自动抽模式，带置信度评分，下次相关任务时被召回；跑偏的经验不会直接变成规则。
- **Token 优化是设计目标：** README 口号 “Optimize the context window. Persist everything else.”（只把必要的放进上下文窗口，其余全部持久化到外面。）技能按需加载、子 agent 各用各的上下文、规则只装挑过的，以此控制上下文膨胀。
- **TDD 是带证据的门禁，不是口号：** `/ecc:plan` → 确认/改计划 → 激活 tdd-workflow → 先拿到 RED 证据（失败测试）→ 实现到 GREEN → 全新上下文审查 → 回归测试修发现的问题 → 验证构建、lint、类型与测试。结果不只是代码，而是一条证据链：计划、失败测试、通过测试、审查意见、最终验证。
- **跨宿主但不平均：** Claude Code 是稳定主宿主；Codex 与 Qoder 有原生插件路径；Cursor、OpenCode、Gemini、Zed、Qwen、Hermes、OpenClaw、Kimi、Antigravity 等是能力受限的适配器——README 明确要求先查 support status matrix，别默认各家功能一样。
- **两个要注意的点（README 原文）：** ① 一个 harness 只选一种安装路径，别把插件安装和手动安装叠加，会重复加载技能与 hooks。② 只从官方渠道安装：GitHub 仓库、npm 包 `ecc-universal` 与 `ecc-agentshield`、GitHub App、插件 slug `ecc@ecc`、官网 ecc.tools；“Third-party re-uploads and unofficial mirrors are not maintained or reviewed by the project and may contain malware.”（第三方重传与非官方镜像未经项目维护与审查，可能含恶意软件。）
- **付费部分是分开的：** 开源仓库永久 MIT；ECC Pro 是面向私有仓库的托管 GitHub App，私有仓 $19/人/月起，赞助与 Pro 订阅者资助开发。

## 典型应用场景

1. **从零做一个新功能：** `$ /ecc:plan "Add usage-based billing alerts"`（README 原句）——先确认或修改计划，再激活 tdd-workflow：先写失败测试拿 RED 证据、实现到 GREEN、全新上下文审查、回归测试修问题、最后验证构建与测试，全程留证据链。
2. **修一个顽固 bug：** tdd-workflow 技能先写一个能复现 bug 的失败测试，再修、再验测试通过，`/code-review` 让 code-reviewer 从全新上下文抓回归；构建挂了找 build-error-resolver。
3. **上线前安检：** `/security-scan` 让 security-reviewer 按 OWASP Top 10 审计，e2e-testing 技能跑关键用户流程测试，`/test-coverage` 验证 80%+ 覆盖率；AgentShield 顺带扫一遍 hooks、MCP 配置与密钥有没有泄露。
4. **换工具不断档：** 平时 Claude Code、偶尔 Codex 或 Kimi Code——同一套技能、记忆与流程跟着走，`ecc memory handoff` 把“继续做认证迁移”这个上下文从一个 harness 交给另一个，不用重讲。
5. **给团队立可复用的规矩：** 把反复验证有效的打法沉淀成 instincts 与 skills（continuous-learning-v2 自动提炼、带置信度评分），新人或新 agent 直接复用；rules 按语言挑着装，TypeScript 项目只装 TS 规范，不污染上下文。

## 架构说明

仓库 README 里没有内嵌架构图或流程图（2026-11-23 实测），架构按 README 的组件树与概念表转写，未编造图片链接。README 顶部有一张横幅图与 star-history 增长曲线（链接见源码链接节），可作热度佐证。

- **五层：宿主适配层 → 概念层 → 执行层 → 记忆层 → 安全层。** 你一句话 → agent 按需加载技能（skills 是主界面，commands 是兼容入口）→ 命中时派给专业子 agent（各用独立上下文与工具权限）→ hooks 在工具事件上做确定性检查（不经过模型上下文）→ 会话经验沉淀进 Memory Vault 与 instincts → AgentShield 在外围扫 harness 自身。
- **概念分工（README「Skills keep the context focused」表照录）：** Skills 是按需加载的可复用工作流；Agents 是带独立上下文与工具权限的专职工人，隔离规划、实现与审查；Rules 是常驻标准，只装挑过的；Hooks 是宿主事件触发的脚本，在模型上下文之外运行；Instincts 是从真实会话学到的、带置信度评分的模式，相关时被召回。
- **仓库结构（README「What's Inside」树照录）：** `agents/`（72 个子 agent）`skills/`（328 个工作流）`commands/`（99 条命令）`rules/`（通用 + 语言标准）`hooks/`（运行时自动化与强制检查）`scripts/`（安装、修复、同步、编排与检查）`docs/`（公开安装、架构与操作指南）；各宿主适配目录（`.claude-plugin/`、`.codex/`、`.opencode/`、`.cursor/` 等）只打包/映射同一套工作流，不另维护副本。
- **记忆与交接：** Memory Vault 用可移植的 `ecc.memory.v1` Markdown 文档，不复制厂商 transcript；项目记忆默认 fail-closed `.gitignore` 保护，团队共享需人工检查后提交。
- **审查门（强制流程的落点）：** 计划门（计划先成可编辑的 artifact 再开工）；TDD 门（先拿 RED 证据再实现，覆盖率 80%+）；全新上下文审查门（同一上下文既写又审会被盲点骗过）；完成验证门（构建、lint、类型、测试全验）；安全门（AgentShield 扫提示词、hooks、MCP 配置、权限与密钥）。

```
你一句话 ──▶ skills 按需加载（主界面；commands 是兼容入口）
                │
                ▼
        派给专业子 agent（72 个，各用独立上下文与工具权限）
                │
                ▼
        七步循环：plan → test → implement → review → verify
                → remember → improve
                │
                ▼
        门禁：计划成文 / TDD 先行 RED→GREEN / 全新上下文审查
              / 80%+ 覆盖率 / 构建 lint 类型全验
                │
                ▼
        经验沉淀：Memory Vault（跨宿主交接）+ instincts（带置信度）
        外围：AgentShield 扫 harness 自身（提示词/hooks/MCP/密钥）
```

## 安装 / 使用方式

```bash
# 推荐：通用向导安装（Claude Code / Codex / Kimi Code）
npx ecc-universal@2.2.3 setup

# 多宿主一次配好（向导里勾选组合）：
npx ecc-universal@2.2.3 install --guided

# Claude Code 原生插件方式（二选一，别叠加）：
/plugin install ecc@ecc

# Codex：
codex plugin add ecc@ecc

# Cursor / OpenCode / Gemini CLI / Zed 等走适配器：
bash ./install.sh --target cursor   # --target 可换 opencode / gemini / zed 等

# 装完验证：新开 Claude Code 会话，跑
/plugin list
# 确认 ecc@ecc 已启用；再跑
$ /ecc:plan "Add authentication"
# 正常会先让你确认或修改计划，而不是直接开写代码。

# 统一记忆库（另装运行时）：
npm install -g ecc-universal@2.2.3
ecc memory init --scope project
ecc memory search "authentication migration" --target-harness codex
```

- **前置要求：** Node.js 18+；Claude Code 插件安装还需 Git 与 Claude Code 2.1+ 在 PATH 上。
- **装完不用学全套：** README 原话 “Start with the workflow you need, not the full catalog.”（从你需要的那个工作流开始，不用先啃完整目录。）常用入口就四个：`/ecc:plan` 做功能、`/code-review` 审代码、`/build-fix` 修构建、`/context-budget` 查上下文压力。
- **一个 harness 只选一种装法：** 插件装和手动装别叠加，会重复加载技能与 hooks；多宿主可以各装各的。
- **别默认各家功能一样：** Claude Code 支持最全，Codex/Qoder 次之，Cursor 等是适配器；装前先看仓库 README 里的 support status matrix。
- **只从官方渠道装：** 仓库、npm 的 `ecc-universal` / `ecc-agentshield`、GitHub App、`ecc@ecc`、ecc.tools；第三方重传可能含恶意软件。

## 源码与相关链接

- 源码仓库：https://github.com/affaan-m/ECC
- 官网：https://ecc.tools
- 星数增长曲线（README 内嵌）：https://www.star-history.com/affaan-m/ecc
- 作者：affaan-m（单人维护者，README 称每周跨 7 个宿主发版）
- 许可证：MIT（仓库页实测，2026-11-23；README 原话 “This repo is MIT-licensed forever.”）
- 出品方：affaan-m / ECC Tools
- 实测参考：RepoTrending 星数页 https://repotrending.com/repo/affaan-m/ECC/ ；GitHub Trending 月榜文章（2026-11-12，ECC 当月 +7,552 星、总 81,569 星为当时数据）https://medium.com/@altairaisolutions/39-ai-repos-gaining-the-most-github-stars-this-month-887944fb2a22 ；GitHub AI 热点报告（2026-11-18，ECC 当日 +1.1k 星、306.3k 星）https://raw.githubusercontent.com/JuliaYu907/github-ai-radar/main/reports/2026-11-18/github_ai_hot_repo_2026-11-18_en.md

## 抖音文案

- 标题：给 AI 装个操作系统？30 万人都装了这个
- 正文：ECC 是给 coding agent 装的操作系统：72 个子 agent、328 个技能，一次装齐，先计划、再测试、最后才写代码。30.9 万星还在涨，源码在 affaan-m/ECC。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode
- 发布由用户手动操作。

## YouTube 文案

- Title: Give Your AI an Operating System — 309K Stars Agree
- Description: ECC is an operating system for your coding agent — 72 subagents, 328 skills in one install: plan first, test second, code last. 309K stars and still climbing. Source: affaan-m/ECC.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2124674325592629620)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-23）实测，星数会持续增长，请以仓库页面实时数据为准。*
