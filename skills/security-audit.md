# 第 1 期 · security-audit（2026-10-24）

**源码仓库：** https://github.com/cloudflare/security-audit-skill
**分类：** 安全与审计
**推荐日期：** 2026-10-24

**一句话定位：** 把你的 coding agent（Claude Code / Codex 等） 变成安全审计员：用多组隔离的子 agent 做六阶段审计，每个"疑似漏洞"都交给另一个 独立 agent 去"证伪"，只输出经得起质疑的机器可读结论。

> 本期说明：今日入选的是近两周热度上升最快的 skill，而非全新发布。
> Cloudflare 的 `security-audit-skill` 仓库创建于 2026-06-18，但过去约两周星数爆发式增长：
> 10 月 22 日登上 GitHub Trending 榜首（来源：digisoulhub.com，10 月 23 日）。
> 仓库页面今日（2026-10-24）实测数据：42,154 stars / 2,633 forks / 160 watchers，
> 对比 10 月 21 日约 25.6k（来源：explainx.ai）、10 月 22 日 38,827 且单日新增 2,979
> （来源：digisoulhub.com），约三天新增约 1.6 万 stars。
> Hacker News 讨论帖约 210+ points（来源：smartscope.blog、explainx.ai）。
> 按任务规则，当日无更值得推荐的新 skill 时选近两周最热者，特此说明。

## 为什么选它

- **GitHub 顶级热度**：10 月 22 日登顶 GitHub Trending，当天新增 2,979 stars
  （来源：digisoulhub.com）；截至 2026-10-24 仓库页面实测 42,154 stars、2,633 forks。
- **社区讨论热**：Hacker News 讨论帖约 210+ points；10 月 16–23 日多家技术媒体
  （fireup.pro、aifrontier.co.jp、dennysentinel.com、dev.to 等）集中报道解读。
- **大厂出品 + 实战出身**：这是 Cloudflare 安全 AI 研究团队内部漏洞发现体系
  （vulnerability discovery harness）的起点——同一个 450 行左右的 skill，
  6 周内被他们发展成持续扫描 128 个内部仓库的多阶段舰队级系统
  （来源：仓库 README；Cloudflare 工程博客《Build your own vulnerability harness》）。
- **方法论上戳中痛点**：AI 审计最常见的问题是幻觉和误报，这个 skill 的核心设计
  就是"发现者和验证者永远不是同一个 agent"，直接对标了这个行业顽疾。

## 详细功能描述

这是一个 Agent Skills 标准（SKILL.md）的 skill 包，安装后当你对 agent 说
"security audit this codebase"（或"找漏洞"、"做渗透测试"等触发语），
agent 会自动加载并执行一套六阶段审计流程：

1. **侦察（Reconnaissance）**：绘制代码库架构、信任边界、输入面，
   产出 `architecture.md` 和确定性覆盖台账 `coverage-ledger.json`。
2. **覆盖驱动的猎杀（Coverage-led hunting）**：从台账逐条派发独立"猎人" agent
   找漏洞；"覆盖批评家" agent 专门查猎人漏掉的地方。
3. **候选验证（Candidate validation）**：每一个疑似漏洞交给一个**全新的验证者
   agent 去试图证伪它**——"检查结论的 agent 永远不是发现它的那个"。
4. **结构化输出（Structured output）**：结论写入 `findings.json`，
   每条结论三态其一：`confirmed`（已确认，有完整证据链）、`needs_validation`
   （有明确未决事实，不评严重性）、`rejected`（被证伪）；
   并用随仓库的 `report-schema.json` + 零依赖的 `validate-findings.cjs` 做 schema 校验。
5. **独立复核（Independent record verification）**：再用一批新 agent 复核最终证据
   引用的源码；有实质修改的再派独立验证者。
6. **目标中立报告（Target-neutral reporting）**：生成 `REPORT.md`、
   `FINDINGS-DETAIL.md`、`NEEDS-VALIDATION.md` 三份报告。

设计原则（README 原文）：只确认"已证实的边界失效"；**严重性 = 可能性 × 影响，
不是偏离 checklist**；某层防护已挡住攻击时，缺第二层只记为 hardening note，
不算漏洞；多次运行结果是叠加的（Cloudflare 实测：单次运行只找出多次运行
总漏洞数的大约一半，所以要跑多次）。

自带 11 份猎杀指南覆盖：原生代码内存安全、AI/LLM 应用（提示注入、agent 工具
滥用、不安全模型输出处理）、Web 协议与鉴权、客户端、供应链与发布、云与部署、
RPC 与消息队列、资源耗尽、租户隔离与数据生命周期、桌面/移动与本地 IPC。

## 典型应用场景

1. **发布前安全评审**：大版本上线前对核心服务跑一次深度审计，拿机器可读的
   `findings.json` 直接进漏洞 triage 流程。
2. **定期重复审计**：每月/每季度跑一次，多次运行结果叠加——第二次运行会读上次的
   台账，专门补上次没覆盖到的地方，越跑越准。
3. **AI 生成代码的质检**：vibe coding 产出的代码让 AI 自己再审一遍，
   特别适合 AI/LLM 应用自身的安全问题（提示注入、不安全输出处理）。
4. **供应链与 CI 安全检查**：用供应链猎杀指南审计依赖、CI 流水线、签名与发布流程。
5. **开源项目自查**：MIT 协议免费商用，个人开发者也能给自己的项目做一次
   "Cloudflare 同款"审计，注意必须在沙箱里跑。

## 架构说明

仓库中**没有架构图/流程图**（仓库仅含 Markdown 文档和两个 JS 校验器），
以下用文字描述其工作流架构：

```
用户请求（"security audit this codebase"）
        │
        ▼
┌─ 父 Agent（编排者，加载 SKILL.md）────────────────┐
│                                                    │
│  Phase 1 侦察 ──► architecture.md + coverage-ledger.json
│       │            （validate-coverage-ledger.cjs 校验）
│  Phase 2 猎杀 ──► 隔离的 Hunter agents（按台账单元派发）
│       │            Coverage critics 查漏
│  Phase 3 验证 ──► 全新 Verifier agents（只证伪、不产出新结论）
│       │
│  Phase 4 输出 ──► findings.json（confirmed/needs_validation/rejected）
│       │            report-schema.json + validate-findings.cjs 校验
│  Phase 5 复核 ──► 新一批 agents 复核源码引用
│       │
│  Phase 6 报告 ──► REPORT.md / FINDINGS-DETAIL.md / NEEDS-VALIDATION.md
│                                                    │
└────────────────────────────────────────────────────┘
        多次运行：复用上次台账与结论，补缺口、重验变更 ── 叠加式覆盖
```

关键架构思想是"角色隔离 + 对抗验证"：猎人（Hunter）只负责找、验证者（Verifier）
只负责证伪且被明令禁止产出自己的结论，避免"自己给自己判分"的幻觉放大；
覆盖台账（coverage-ledger）是跨多次运行的"记忆"，保证审计是累积的而不是
每次从零开始。

## 安装 / 使用方式

```bash
# 需要 Node.js（跑两个零依赖校验器）
npx skills add https://github.com/cloudflare/security-audit-skill \
  --skill security-audit
# 加 --global 可装到用户级；跑 npx skills --help 看 agent 选择与非交互选项
```

然后在要审计的代码库里启动你的 coding agent，说：

```
security audit this codebase
```

也可以缩小范围：`find security vulnerabilities in ./src`，
或指定输出目录：`do a security review, output to ~/audits/my-project`
（默认输出到 `~/security-audit-skill/<repo名>/run-<N>`，不污染目标仓库）。

**前提要求（README 原文）**：agent 的模型必须支持 tool use 和并行 sub-agent；
若要让 agent 实际构建/运行目标代码，必须备好**操作系统级沙箱**（禁用外网、
环境白名单、资源限制、只写指定 scratch 目录），否则流程会把未验证的线索
保守地记为 `needs_validation` 而不执行代码。审计只描述修复方案，不修改目标源码；
禁止探测线上系统、生产凭证与他人数据。

---

*数据核对日期：2026-10-24；星数/热度数据以各来源页面实际显示为准。*

## 视频与发布

- X：未发 X
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-10-24）实测，星数会持续增长，请以仓库页面实时数据为准。*
