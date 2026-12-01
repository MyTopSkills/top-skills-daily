# 第 24 期 · REA（2026-11-16）

**源码仓库：** https://github.com/morluto/rea
**分类：** 搜索、数据与逆向
**推荐日期：** 2026-11-16

**一句话定位：** 一个 MCP，让你的 agent 不用源码也能逆向任何软件——从应用行为一直查到原生二进制。

## 为什么选它

- **上周全站涨星第一：** GitHub Trending 周榜（2026-11-09 至 11-15）第 1 名，单周 +17,604 星（数据来源：ghtrends.dev weekly，2026-11-16 更新）。
- **星数（GitHub 仓库页实测，2026-11-16 00:56 UTC）：461,986 stars、113,125 forks**；MIT 许可证；建仓 2026-04-14，7,996 次提交、40 个 release；README 里已挂出“🎉 400,000 GitHub stars”里程碑。
- **刚发新版：** v6.9.0 发布于 2026-11-11（5 天前），亮点是“从录制的应用状态构建并测试桌面任务”、离线可查更多交付物（应用包、固件、NTFS 取证、API 契约、V8 代码缓存），以及证据分页与覆盖率。
- **选它而非本周其他热门的原因：** Caveman（11.9 万星，v4.1.0 刚发）本周也在榜，但它是 9 月就爆过的“省 token 话术”梗，角度偏趣味；openai/codex-security（约 1.2 万星）与第 1 期 Cloudflare security-audit 审计路线重叠；awesome-gamedev-agent-skills（游戏开发 79 技能包）热度主要来自 skills.sh 安装量而非仓库本身。REA 是系列里第一个“逆向工程”型 skill，角度全新，且是上周全站涨星冠军。

## 详细功能描述

REA 解决的核心问题是：**看到喜欢的功能，却没有源码，不知道它怎么实现的。** 以前逆向要人肉开 Hopper/Ghidra 对着汇编啃；REA 把这套能力包成一个 MCP，让 agent 直接替你查，查完还把证据和局限一并交出来，agent 再按证据给你讲明白、甚至照着写一份实现。

- **一个 MCP，打通 30+ 类分析目标：** 原生二进制（伪代码、汇编、字符串、符号、调用与引用）、JavaScript / Electron 应用（模块、import、source map、路由、IPC、原生插件）、.NET 程序集、Android APK（清单、类、反编译方法）、网站（页面结构、脚本、网络观测、截图）、抓包文件（HAR / SAZ）、固件、Go / Rust 二进制、GPU 代码对象、模型文件（GGUF / safetensors）、SQLite、WASM、EVM 字节码、macOS 崩溃报告等（README “What you can analyze” 全表）。
- **证据优先，不编结论：** 每次分析都在本地跑，结果附带证据与局限——能查到的给代码和引用，查不到的明确标成 unknown，不让 agent 把猜测当事实写进实现。
- **接主流逆向引擎：** 原生分析可接你已有的 Hopper、Ghidra、IDA 或 Kuna（setup 经批准可代装 Hopper）；静态 JS 与 .NET 检查不需要任何原生引擎；离线检查还支持 objdump 与 Rizin。
- **两种用法：** 问 agent（“搞懂 Notes 应用的搜索是怎么做的，拿出证据，再给我写个类似功能”），或直接敲终端（`npx -y rea-agents@latest analyze-javascript-application /path/to/app --json`）。
- **顺带能造 RL 训练环境：** 把录制的 Web 应用会话转成 agent 可调用的工具，导出成 AgentEnv 环境，用来做强化学习训练或评测；桌面应用也能从一句话录制任务造环境。
- **本地运行、隐私干净：** 分析全在本地，目标应用不上传（agent 自己的模型服务商数据政策另算）；MCP 默认用紧凑 schema 省上下文，输出 schema 默认不广播、服务端自行校验。
- **多语言文档：** README 有 23 种语言版本（含简体中文）；官网 rea.tools 有图文指南与真实案例库。
- **注意：** 需要 Node.js 22.x（≥22.23.4）/ 24.x（≥24.22.1）/ 26.12.1+；商业逆向工具（IDA Pro、Hopper、JEB）须自行合法取得授权，REA 不提供破解与授权；仅用于合法研究、教育、互操作与自己有权检查的软件（README Disclaimer 原文）。

## 典型应用场景

1. **看到竞品的好功能想学过来：** 让 agent 查“这个搜索是怎么实现的”，拿到证据链，再照着写一份自己的实现，不用对着黑盒猜。
2. **摸清 Electron 应用的内部链路：** 比如 Notion 的剪贴板功能——从渲染进程 API 出发，跟过 preload 与 IPC 进主进程，再看富文本剪贴板格式（官网 Showcase 真实案例）。
3. **给 agent 造练手环境（RL 训练/评测）：** 录一段 Web 应用会话，导出 AgentEnv 环境，让 agent 在里面练“找问题、建文件夹”这类任务，不用跑原应用。
4. **老游戏与二进制考古：** 16 位 DOS 游戏的弹幕环计算、经典游戏的音效声像算法，都能从二进制里还原出来并用测试验证。
5. **应用交付物安检：** 查 APK 签名、PE 证书、应用包资源清单、发布暴露面（`rea audit-release-exposure`），发版前先扫一遍。

## 架构说明

仓库 README 自带一张官方流程图（已核实可打开），四步闭环：

![REA investigation flow](https://raw.githubusercontent.com/morluto/rea/main/website/public/assets/figures/rea-investigation-flow.svg)

流程图直链（核实于 2026-11-16 00:58 UTC，浏览器实测可正常渲染）：https://raw.githubusercontent.com/morluto/rea/main/website/public/assets/figures/rea-investigation-flow.svg

- **提问层（Ask）：** 你的 agent + 本地目标（应用 / 二进制 / 浏览器），提出要搞懂的问题。
- **检查与追踪层（Inspect & trace）：** REA 经 MCP / CLI 接入，下方挂“本地分析适配器”（Analysis tools / Local analysis adapters），调用 Hopper / Ghidra / IDA / Kuna 等引擎或内置静态检查。
- **证据层（Read the evidence）：** 返回代码、引用与未知项（Code / references / unknowns），结论永远带证据与局限。
- **应用层（Use what you learn）：** agent 据此解释、实现、测试；有追问时从第 4 步 loop 回第 2 步继续深挖。
- **分发层：** npm 包 `rea-agents`（`npx rea-agents setup` 一键注册 MCP + 工作流指令，支持 Claude Code、Codex、Cursor、Gemini CLI、Grok Build 等）、skills.sh 技能页、Claude Code / Codex 插件与 Cursor Marketplace 插件。
- **端到端数据流：**

```
你的问题 ──▶ agent 提问（本地目标）
                │
                ▼
        REA（MCP / CLI）──▶ 本地分析适配器 ──▶ Hopper / Ghidra / IDA / Kuna / 内置静态检查
                │
                ▼
        返回证据：代码 + 引用 + 未知项
                │
                ▼
        agent 解释 / 实现 / 测试 ──▶ 有追问则 loop 回检查层
```

## 安装 / 使用方式

```bash
# 一键接入你的 agent（推荐）：
npx rea-agents setup
# 按提示选 agent、确认改动、重启 agent 即可
# 支持 Claude Code、Codex、Cursor、Gemini CLI、Grok Build 等

# 问你的 agent（把 Notes 换成目标应用）：
# Understand how search works in the Notes app, show me the evidence,
# and build a similar feature for my project.

# 直接用终端分析一个 JS / Electron 应用目录：
npx -y rea-agents@latest analyze-javascript-application /absolute/path/to/app --json

# 常驻 rea 命令：
npm install --global rea-agents
rea --help

# 保持更新（REA 迭代很快）：
rea update
# 或
npx rea-agents@latest setup
```

- **注意：** 原生深度分析需要 Hopper / Ghidra / IDA / Kuna 之一（setup 可经批准代装 Hopper）；静态 JS 与 .NET 检查不需要；Linux 下 Ghidra、JADX 等启动需要 procps 兼容的系统 `ps`。

---

## 源码与相关链接

- 源码仓库：https://github.com/morluto/rea
- 官网：https://rea.tools/
- 指南：https://rea.tools/guides/
- 真实案例库：https://rea.tools/showcase/
- skills.sh 技能页：https://skills.sh/morluto/rea/reverse-engineer-anything
- npm 包：https://www.npmjs.com/package/rea-agents
- Star History：https://www.star-history.com/?repos=morluto%2Frea&type=date
- 许可证：MIT（仓库页实测，2026-11-16）
- 语言：TypeScript + 各类原生分析引擎对接；需要 Node.js 22.x / 24.x / 26.12.1+

## 抖音文案

- 标题：不用源码，也能看懂任何软件？这 skill 上周涨星全站第一
- 正文：REA 让你的 agent 不用源码就能逆向任何软件——原生二进制、Electron 应用、APK、网站全都能查，每个结论都附证据。上周 GitHub 全站涨星第一（+17,604 星），v6.9.0 刚发布。源码：github.com/morluto/rea。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #逆向工程 #ClaudeCode
- 发布由用户手动操作。

## YouTube 文案

- Title: Your Agent Can Reverse Engineer ANY App — No Source Code Needed | Top Skills Daily Ep. 24
- Description: REA gives your coding agent one MCP to reverse engineer anything — native binaries, Electron apps, APKs, websites — with evidence behind every finding. It was the #1 star gainer on all of GitHub last week (+17,604 stars, 461,986 total). The DX-Ball showcase: rebuilt C code passed 3,205 original x86 cases and reproduced all 63 compiled function bytes. Source code: github.com/morluto/rea
- Tags: #TopSkillsDaily #AIAgent #OpenSource #ReverseEngineering #ClaudeCode
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2122138523281072360)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-16）实测，星数会持续增长，请以仓库页面实时数据为准。*
