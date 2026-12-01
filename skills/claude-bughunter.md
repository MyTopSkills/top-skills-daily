# 第 26 期 · Claude-BugHunter（2026-11-18）

**源码仓库：** https://github.com/elementalsouls/Claude-BugHunter
**分类：** 安全与审计
**推荐日期：** 2026-11-18

**一句话定位：** 83 个技能装进 Claude Code——从侦察、找漏洞、验证到写上报报告，把一次授权漏洞狩猎做成有纪律的六步流程。

## 为什么选它

- **今天登顶 GitHub Trending 日榜第 1（2026-11-18 实测）：** 在当日趋势榜上排第 1，前面没有任何仓库，后面是 last30days-skill、阿里 open-code-review、腾讯 LoopForge 等。
- **星数（GitHub 仓库页实测，2026-11-18 00:56 UTC）：9,296 stars、1,357 forks**；代码 MIT 许可证、内容 CC BY 4.0；建仓 2026-05-05，已提交 339 次。
- **涨星速度是今天全站最猛的一档：** ghtrends.dev 按 GitHub 官方 star 历史统计，2026-11-17 一个 UTC 日内 +1,252 星；本周 +3.7k 星（gitofanton，截至 11 月 17 日 23:32 UTC）；GitHub 趋势页同日显示“1,072 stars today”。
- **近期有重大更新，不是旧仓库翻红：** v3 社区扩展新增 20 多个框架/场景技能（83 个技能里 55 个原创、20 个社区 v3、8 个引自上游），企业边界攻击层、Burp MCP 集成、`cbh` CLI 都是这一代才成型的完整形态。
- **系列新赛道：** 第 1 期 Cloudflare security-audit 是“审自己的代码”，这一期是反过来的“对外找漏洞、打赏金、做红队”——同样是安全，但方法和产出完全不同，不重复。
- **先说红线：** 这是进攻性安全工具，只用于自己拥有或有书面授权的目标（赏金计划在围资产、渗透测试授权书、CTF、自己的基础设施）。仓库 README 用整整一节讲授权与 7 问验证关，并明确排除 0-day 武器化、后渗透工具、恶意软件开发。报告里先把这条讲清，再讲功能。

## 详细功能描述

Claude-BugHunter 解决的核心问题是：**大多数人用 Claude 做安全，要么只有一个笼统的“安全”提示词，要么收藏了 30 篇已公开报告、每次动手前重读一遍——两种都撑不过第二个目标。** 这套技能把一线猎手和红队队员的操作经验 codify 成 Claude 能按主题自动加载的技能包：你用大白话说在测什么，对应的技能自己加载，不用按名调用。

- **83 个技能，按主题自动加载（README 实数）：** 58 个 `hunt-*` 狩猎技能、10 个企业平台攻击技能、6 个报告与验证技能、5 个侦察与 OSINT 技能、4 个方法论与心态技能；另有 15 个斜杠命令（`/hunt`、`/recon`、`/triage`、`/validate`、`/report` 等）。
- **58 个 `hunt-*` 技能，来自 681 份已公开报告：** 从 HackerOne 已公开报告里提炼的检测模式、payload、绕过表和链路模板，覆盖 24 类核心漏洞：XSS（174 份报告）、RCE（67）、LFI（31）、IDOR（26）、SSRF（15）、SQLi（12）、OAuth（19）、GraphQL（12）、JWT 加密、RAG 向量库、验证码绕过等；433 份已逐篇引用、可审计。不是抽象的 OWASP Top 10，是真实 triager 付过钱的链路模板。
- **企业边界攻击层（10 个技能，2024–2026 CVE 链）：** M365/Entra ID 全链（用户枚举、智能锁定数学、条件访问绕过、ROPC、SAML SSO）、Okta（推送疲劳、FastPass 滥用）、vCenter（CVE-2021-21972 → CVE-2024-37085）、企业 SSL VPN（Cisco / Fortinet / Citrix / Palo Alto / Pulse / SonicWall / F5）、云 IAM 纵深（AWS/Azure/GCP 的 STS 链、IMDS、跨账号混淆代理）、Android APK 与 iOS 红队管线、供应链侦察。
- **6 阶段工作流（docs/architecture.md）：** 定范围 SCOPE → 侦察 RECON → 狩猎 HUNT → 验证 VALIDATE → 取证 CAPTURE → 报告 REPORT；可以从任意阶段中途加入。每个阶段有明确的技能表、工具和输出物。
- **7 问验证关（`triage-validation`）：** 提交前的硬门槛——攻击者现在能不能用真实 HTTP 请求利用？影响在不在计划的接受列表里？资产在不在围内？需不需要攻击者拿不到的特权？是不是已知行为？影响能不能证明而不只是“理论上可能”？在不在永不提交列表里？一题答 NO 就 KILL，直接换下一个。这一个纪律就是高产猎手和噪音的区别。
- **证据卫生（`evidence-hygiene`）：** 截图前先脱敏——Cookie 字段打码、受害者 PII 黑条、HAR 文件清洗、截图顺序、提交后轮换凭证。README 的“为什么存在”一节坦白：这就是早期实战里踩过的坑（截图漏了 Cookie、泄露受害者 PII）。
- **报告按平台分流：** HackerOne / Bugcrowd（VRT 感知严重度、超围反驳）/ Intigriti / Immunefi 四套模板，CVSS 3.1 + 4.0；红队另有客户交付格式（50KB+ MD + DOCX、内嵌截图）。
- **一个安装、五个 agent 宿主：** 技能就是标准 SKILL.md 格式，Claude Code、OpenCode、OpenAI Codex CLI、Hermes Agent、Google AntiGravity 都能加载；`install.sh --all --burp-mcp` 一次装到各宿主目录并接好 Burp MCP。Burp MCP 让 Claude 直接读/回放 Burp 代理历史里的 HTTP 流量，不用再手动把 curl 粘贴进聊天。
- **`/hunt` 脚手架 + `cbh` CLI：** `hunt <目标>` 一键生成 `~/Targets/<目标>/` 任务文件夹（scope.md、findings/、evidence/、submissions.txt、notes.md）；`cbh` 是终端原生 runner，编排侦察、分类、验证、上报。
- **实战验证过的来源：** 作者在授权赏金与红队任务里打磨出来，另在 DVWA、OWASP Juice Shop、Hacker101、testphp.vulnweb.com 等公开训练平台验证过。
- **注意 Anthropic 的运行时限制：** README 明确提醒，Anthropic 模型默认会拦截“漏洞利用或进攻性安全工具开发”类请求，做授权进攻性工作要申请免费的 Cyber Verification Program（CVP）调整防护；Opus 5 上部分高风险请求还会静默回落到 Opus 4.8。不要把进攻性任务改写成防御性描述去绕分类——去申请 CVP。

## 典型应用场景

1. **挖赏金的第一天：** 接一个 HackerOne 目标，`hunt` 搭任务文件夹、解析计划页写 scope.md，跑外部侦察排攻击面优先级，再按漏洞类逐个上 `hunt-*` 技能。
2. **测一个可疑参数：** 在 JS 里看到 `/api/users/{id}/orders`，一句话说“用两个测试账号测 IDOR”，`hunt-idor` 直接带你走检测模式、payload 与双账号验证。
3. **打企业边界：** 对外红队测 M365/Entra、Okta、SSL VPN 或 vCenter，按 2024–2026 CVE 链走平台技能，拿到凭证后用 `cloud-iam-deep` 判断能提权到哪。
4. **提交前过关：** 自认找到漏洞先跑 `/triage`，7 问验证关一票否决，过了才写报告——省下被 triager 打回的时间，也保住有效率。
5. **审自己的代码和资产：** 防御性场景同样适用：对自己拥有的仓库做 OWASP Top 10 审查、修漏洞，`evidence-hygiene` 保证截图和 HAR 不泄露敏感信息。

## 架构说明

仓库 README 本身没有内嵌架构图，但 `docs/architecture.md` 里有三张官方架构图（2026-11-18 实测，链接有效）：

- 架构总览图（6 阶段 × 83 技能映射）：https://github.com/elementalsouls/Claude-BugHunter/raw/main/docs/assets/architecture-overview.svg
- 三层能力栈图（方法论 + 侦察 → 狩猎武器库 → 上报交付）：https://github.com/elementalsouls/Claude-BugHunter/raw/main/docs/assets/capability-map.svg
-  engagement 流水线图（含验证关的 4 种分支结果 PASS / KILL / CHAIN-REQUIRED / DOWNGRADE）：https://github.com/elementalsouls/Claude-BugHunter/raw/main/docs/assets/engagement-flow.svg

按 `docs/architecture.md` 的文字结构转写，未编造图片链接：

- **方法论层（Think）：** `bb-methodology` + `redteam-mindset`——5 阶段非线性工作流、批判性思维框架、红队操作员纪律；决定“怎么想”。
- **狩猎层（Hunt）：** 58 个 `hunt-*` 技能（每类漏洞一个）+ 8 个企业平台攻击技能；决定“找什么、怎么找”。
- **侦察层（Recon）：** `offensive-osint`（15 组探针/正则/dork 武器库）、`web2-recon`（子域枚举、主机发现、URL 爬取）、`recon-scope-triage`（先确权、去重，再动手）。
- **交付层（Ship it）：** `triage-validation`（7 问验证关）+ `report-writing` / `bugcrowd-reporting` / `redteam-report-template` + `evidence-hygiene`（取证脱敏）；决定“什么能报、怎么写、证据怎么处理”。
- **集成层：** Burp MCP（读/回放代理流量）、`hunt` 脚手架（任务文件夹）、`cbh` CLI（编排器）、HackerOne API（用 `public-skills-builder` 从新公开报告刷新技能内容）。
- **范围边界是设计的一部分：** 明确排除内网 AD 攻击、Cobalt Strike 等 C2 框架、后渗透与持久化、AMSI/EDR 绕过、iOS/硬件/工控、二进制利用——这些是另一个技能包的地盘，README 宁可先说清楚也不让用户中途才发现。

```
你的目标 ──▶ SCOPE：hunt 搭任务夹，解析计划页写 scope.md
                │
                ▼
        RECON：子域枚举 → 存活主机 → 技术指纹 → 排优先级
                │
                ▼
        HUNT：按主题自动加载 hunt-* 技能（XSS / SSRF / IDOR / RCE…）
                │   企业边界：M365 / Okta / VPN / vCenter CVE 链
                ▼
        VALIDATE：7 问验证关 —— 一票否决（PASS / KILL / 需成链 / 降级）
                │
                ▼
        CAPTURE：截图脱敏、Cookie 打码、PII 黑条、HAR 清洗
                │
                ▼
        REPORT：H1 / Bugcrowd / Intigriti / Immunefi 模板 + VRT 严重度
```

## 安装 / 使用方式

```bash
# 方式 A — Claude Code 插件（推荐），在 Claude Code 里：
/plugin marketplace add elementalsouls/Claude-BugHunter
/plugin install claude-bughunter@elementalsouls
# 83 个技能 + 15 个命令以 claude-bughunter: 命名空间加载，不用拷文件

# 方式 B — 复制安装（macOS / Linux）：
git clone https://github.com/elementalsouls/Claude-BugHunter.git
cd Claude-BugHunter
bash scripts/install.sh            # 只装 Claude Code
bash scripts/install.sh --all --burp-mcp   # 五个宿主全装 + 接 Burp MCP
# Windows：pwsh ./scripts/install.ps1（-All -BurpMcp）

# cbh CLI（终端原生 runner，独立安装）：
pipx install git+https://github.com/elementalsouls/Claude-BugHunter

# 上手（装完直接说大白话，不用按名调用技能）：
# > Testing acme.com — an in-scope HackerOne target. Run recon and rank the surface.
# Claude 会自动加载 web2-recon、offensive-osint、bb-methodology……
```

- **注意：** 只测你拥有或有书面授权的目标；做授权进攻性工作前，先申请 Anthropic 免费的 Cyber Verification Program（CVP），不要靠改写措辞绕过模型防护。

---

## 源码与相关链接

- 源码仓库：https://github.com/elementalsouls/Claude-BugHunter
- 架构文档：https://github.com/elementalsouls/Claude-BugHunter/blob/main/docs/architecture.md
- 安装指南：仓库内 `INSTALL.md`；使用指南：仓库内 `USAGE.md`
- 许可证：代码 MIT、内容 CC BY 4.0（仓库页实测，2026-11-18）
- 作者：Sachin Sharma（ElementalSoul），Bug Hunting & GenAI Security Research；姐妹项目 Claude-OSINT

## 抖音文案

- 标题：让 Claude 帮你挖漏洞？先过 7 道关
- 正文：Claude-BugHunter 把 83 个漏洞狩猎技能装进 Claude：58 个 hunt 技能覆盖 24 类漏洞，打法来自 681 份真实赏金报告，侦察、验证、上报六步走完。只测有授权的目标，源码：github.com/elementalsouls/Claude-BugHunter。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #网络安全 #ClaudeCode
- 发布由用户手动操作。

## YouTube 文案

- Title: Turn Claude into a Bug Hunter? 83 Skills, #1 on GitHub Trending | Top Skills Daily Ep. 26
- Description: Claude-BugHunter packs 83 bug-hunting skills into Claude Code: 58 hunt skills across 24 vulnerability classes, distilled from 681 disclosed HackerOne reports, with a 6-phase workflow and a 7-question validation gate. Only test targets you're authorized to test. Source code: github.com/elementalsouls/Claude-BugHunter
- Tags: #TopSkillsDaily #AIAgent #OpenSource #CyberSecurity #ClaudeCode
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2122862650472407143)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-18）实测，星数会持续增长，请以仓库页面实时数据为准。*
