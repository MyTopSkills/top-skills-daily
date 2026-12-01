# 第 39 期 · craft-anything（2026-12-01）

**源码仓库：** https://github.com/storytold/craft-anything
**分类：** 编程提效与方法论
**推荐日期：** 2026-12-01

**一句话定位：** 看懂任何软件、再让 AI 照着做一个的纯 Rust 开源引擎：指着任意网站、App 或游戏说一句想要什么，它先用真凭实据拆解原作，再让 coding agent 从零重建、逐项比对打磨到像为止。

## 为什么选它

- **11 月涨星约 4.4 万，全月第 3：** Analytics Vidhya《2026 年 11 月十大热门 GitHub 仓库》第 3 名，称其为当月“最大黑马之一”（one of the month's biggest breakouts），11 月新增约 44,000 星。
- **46,345 星，建仓才 1 个月：** GitHub 仓库页实测（2026-12-01 00:56 UTC）：**46,345 stars、9,139 forks**；建仓 2026-10-31，2,476 次提交、10 个 release——一个月从 0 到 4.6 万星，是本系列至今新仓库爆发力最强的一期。
- **不止是 skill，是 agent 的“逆向 + 重建”引擎：** 320 个工具，每一个既是 CLI 子命令、也是 MCP 工具，任何 agent 都能直接驱动同一套引擎；Claude Code 优先支持，Codex、GitHub Copilot、Grok Build、Kimi Code 等走 ACP 协议也能接。
- **Clean room 机制有分寸：** 默认“净室”模式——不读原作的代码、文件和页面源码，只看访客能看到的东西；Deep 模式才动用全部工具，且明确不绕过 DRM、登录与反作弊，agent 被告知不得复制 logo、图片与文字（除非你拥有或已获授权）。
- **同一团队的第 17 个 Craft 应用：** 出品方 ArtCraft 旗下已有 PhotoCraft、VectorCraft、FilmCraft 等 16 个创作类应用，craft-anything 是其中负责“看懂软件、再造一个”的那个。

## 详细功能描述

craft-anything 解决的问题是：想复刻一个网站、重做一个游戏玩法、读懂一个没源码的软件，过去要么靠人肉翻代码、要么让 agent 凭印象瞎猜。它把“拆解”和“重建”做成同一条有证据、有校验的流水线。

- **一句话核心：** “See how any website, app or game works, then have AI build your own version.”（看懂任何网站、App 或游戏怎么工作，再让 AI 做出你自己的版本。）
- **四步工作流（Study → Build → Check → Ready）：** ① Study：用真实检查工具拆解原作——各宽度下的页面、代码、文件、运行方式；② Build：coding agent 按你指定的语言、框架或引擎从零建新项目；③ Check：把成品与原作逐项比对（网页按三个屏幕宽度逐页比对、游戏跑自带自测、App 跑实际运行），列出还差在哪、逐项打磨；④ Ready：打开、试玩或预览成品，或继续提修改意见、再打磨一轮。
- **320 个工具，CLI 与 MCP 同源：** 引擎内 300 个、AI 与安装层补足其余；每个工具既是 CLI 子命令、也是 MCP 工具，agent 不用开 App 就能跑完整重建（`craft-anything-cli rebuild https://example.com "Recreate this website"`）；结果以证据记录返回，带置信度、覆盖范围与局限说明，大结果先给摘要、再分页细查（`core_evidence_browse`）。
- **Clean room（默认）vs Deep：** 净室模式下不读原作内部——只用你提供的图片、访客视角的网站（截图、可见文本、实测布局、颜色、字体、间距、打开的菜单），以及你允许时拍下的 App 窗口；企图向内看的工具会被拒绝并提示如何开 Deep 模式。Deep 模式动用全部工具：内置解码器、反汇编器与反编译器（另有 Ghidra 支持），读程序代码与文件、读网站 JavaScript 并观察启动页。README 明确：Clean room 是“提供与拒绝什么”的规则，不是操作系统级沙箱。
- **两种用法：** Simple（默认）——“你想做什么？”选网站/App/游戏、贴地址、说一句话、按 Start，项目页显示四步进度、agent 在做什么、提问与审批卡、相似度与剩余步骤；“Just look inside”只拆解、不重建。Advanced——完整工作台：全部工具（Ctrl/Cmd+K）、函数、字符串、伪 C 代码、反汇编、十六进制、调用图、证据、未知项、任务、日志与 agent 控制台。两种模式驱动同一引擎。
- **Agent 接入面：** Claude Code 优先——跑的是你本机上未改动的 `claude` 程序、用你自己的登录，craft-anything 不接触你的账号；Codex 适配器已存在但尚未在真实安装上验证；GitHub Copilot 经 ACP 用已装的 Copilot CLI；Grok Build 经 ACP 用已装的 `grok` 程序；Kimi Code CLI 经 ACP（尚未实跑）；其他讲 ACP 的 agent（Gemini CLI、Qwen Code、opencode、goose、Hermes、Maki、Devin）可切换后端，其中 Maki 与 Devin 已实跑。
- **现在能用的（early alpha 状态，README 自述）：** 桌面 App（Simple 与 Advanced）、CLI 与 MCP 服务器；网站 / App / 游戏的 Study → Build → Check → Ready 全流程（Claude Code 作构建器）；网站三屏宽度检查；Unity、Unreal、Godot 的游戏重建；带 Ghidra 的 Deep 模式；生成图片与 3D 模型（可选，需自备 fal.ai key）；插件（MCP 服务器、带 `wasm-plugins` 选项的构建内 WASM 组件）。
- **项目文件结构：** 新项目默认进 `Documents/Craft Anything`；每个项目文件夹含 `craft.json`（请求、目标、状态与历史）、`capture/`（从目标录到的东西）、`app/`（生成的项目）、`checks/`（每次与原作的比对）、`investigation.cany/`（证据）与 `inbox/`（待决问题）。
- **安全与责任口径（README 原文要点）：** 只用于你拥有或获准检查的软件；绝不绕过 DRM、登录或反作弊；安装依赖会执行代码（npm 默认跑各包的安装脚本），没见过的命令类型会先问你，信任的项目才可设“总是允许”。

## 典型应用场景

1. **复刻一个网站：** 贴上网址、说一句“Recreate this website”，agent 照着布局、样式与行为重建一个自己的版本，三屏宽度逐页比对打磨。
2. **重做一个游戏玩法：** “用 Rust 重做这个游戏的玩法”，在 Unity、Unreal 或 Godot 里重建，跑游戏自带自测校验像不像。
3. **读懂没源码的软件：** 只想看、不想改时用“Just look inside”——函数、伪 C、调用图、证据账本一次给全。
4. **给旧项目改版迭代：** 对已有项目说“把 header 改成蓝色”“加一个联系表单”，在原项目上接着改（`--continue-in` / `--existing edit`）。
5. **让 agent 批量干活：** 不开 App，直接用 CLI / MCP 跑整条重建流水线，或把 320 个工具接进自己的 agent 工作流。

## 架构说明

README 里没有内嵌的独立架构图文件；架构以下述结构转写，核心是 README 自带的四步工作流与三层工具结构，未编造图片链接。README 内含真实应用截图（Make 选择界面、网站项目检查页、贪吃蛇成品 Ready 页、Advanced 工作台），案例卡用其文字内容转述。

```
用户一句话请求（目标 + 想要什么）
        │
        ▼
┌──────────────────────────────────────────────────────┐
│  桌面 App（Simple / Advanced）· CLI · MCP 服务器      │
│  同一套引擎，三种入口                                  │
└──────────────┬───────────────────────────────────────┘
               ▼
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│ 1 Study  │───▶│ 2 Build  │───▶│ 3 Check  │───▶│ 4 Ready  │
│ 真实检查 │    │ coding   │    │ 三屏宽度 │    │ 打开/试玩 │
│ 工具拆解 │    │ agent 重建│    │ 逐页比对 │    │ 或继续改  │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
        ▲              │               │               │
        └──────────────┴── 证据记录（置信度/覆盖/局限）──┘
                       证据账本 investigation.cany
```

- **三层：** 第一层是“入口层”（桌面 App Simple/Advanced、CLI `craft-anything-cli`、MCP 服务器，三者驱动同一引擎；另有 WebAssembly 浏览器查看器）；第二层是“引擎层”（纯 Rust 逆向引擎：320 个工具，覆盖原生程序、.NET、Java、Android、Apple、Electron/JavaScript、网站、固件、抓包、数据库与游戏文件；自带解码器、反汇编器与反编译器，Deep 模式下另接 Ghidra）；第三层是“构建器层”（你本机已登录的 coding agent：Claude Code 优先，Codex、Copilot、Grok Build、Kimi Code 等走 ACP）。
- **关键不变量：** 所有结论都带证据（置信度、覆盖范围、局限说明），大结果先摘要后分页；Clean room 默认拒绝向内看的工具；没见过的命令类型先问用户再执行；重建只复刻布局、样式与行为，不复制 logo、图片与文字（除非拥有或获授权）。
- **信任边界：** Clean room 不是操作系统沙箱——agent 仍以你的身份行动，能读、写、跑什么取决于它自己的权限；安装依赖会执行代码，npm 默认跑安装脚本；macOS 下载需签名与公证校验（README 给出 `spctl` / `codesign` 自查命令）。
- **生态：** 同属 ArtCraft 的 Craft App Suite 共 17 个应用（PhotoCraft、VectorCraft、FilmCraft、LightCraft、PdfCraft、EffectCraft、DesignCraft、FigCraft、WordCraft、SoundCraft、DeckCraft、CADCraft、GridCraft、TextureCraft、MaterialCraft、Craft Anything，以及社区应用 SolidCraft）。

## 安装 / 使用方式

```bash
# 前置：Rust 1.97 或更新（某个依赖需要；rustup update）
# Debian/Ubuntu 桌面 App 还需：build-essential libxkbcommon-dev
#   libxkbcommon-x11-0 libwayland-dev libx11-dev libxrandr-dev
#   libxi-dev libgl1-mesa-dev libgtk-3-dev

git clone https://github.com/storytold/craft-anything && cd craft-anything
cargo run --release -p craft-anything                # 桌面 App
cargo install --path apps/craft-anything-cli         # CLI，装为 craft-anything-cli
craft-anything-cli doctor                            # 检查安装、coding agent 与引擎

# 命令行直接重建（终端里回答提问）：
craft-anything-cli rebuild https://example.com "Recreate this website"
craft-anything-cli rebuild - "A snake game in Rust" --rounds 1
craft-anything-cli rebuild https://example.com "Make the header blue" --continue-in "<project folder>"

# 不用编译：GitHub Releases 页有 Windows / macOS / Linux / FreeBSD /
# Web（WebAssembly）预编译包，macOS 版已签名与公证
```

- **前置要求：** 构建需要本机已登录的 coding agent（Claude Code 优先；`doctor` 会告诉你缺什么）；生成图片与 3D 模型需自备 fal.ai key（可选）。
- **注意：** 目前是 early alpha，部分 agent 后端“已建好、尚未实跑”（Codex 适配器、Kimi Code CLI），行为检查与少数工具仍在完善；新项目默认进 `Documents/Craft Anything`，可在设置里改。

## 源码与相关链接

- 源码仓库：https://github.com/storytold/craft-anything
- 官网：https://getartcraft.com/
- 出品方：ArtCraft Team（storytold）
- 许可证：MIT 或 Apache-2.0 双许可（任选其一；仓库元数据登记为 Apache-2.0）
- 实测参考：GitHub 仓库页 https://github.com/storytold/craft-anything（2026-12-01 00:56 UTC：46,345 stars、9,139 forks；建仓 2026-10-31T14:50:00Z；2,476 commits；10 releases；10 tags）；11 月热度：Analytics Vidhya《2026 年 11 月十大热门 GitHub 仓库》第 3 名（11 月新增约 44,000 星）；状态：early alpha

## 抖音文案

- 标题：一个月涨 4.4 万星的复刻神器
- 正文：craft-anything 是纯 Rust 开源引擎：指着任意网站、App 或游戏说一句想要什么，它先用真凭实据拆解原作，再让 coding agent 从零重建一个，还会逐页比对、反复打磨直到像。建仓仅 1 个月就 46,345 星，源码在 storytold/craft-anything。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #ClaudeCode
- 发布由用户手动操作。

## YouTube 文案

- Title: This Tool Rebuilds Any App From Scratch — 44K Stars in a Month
- Description: craft-anything is a pure-Rust open-source engine: point it at any website, app or game, say what you want — it studies the original with real evidence, then a coding agent rebuilds it from scratch and refines it until it matches. 46,345 stars in its first month. Source: storytold/craft-anything.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #ClaudeCode
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2127574711013900780)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-01）实测，星数会持续增长，请以仓库页面实时数据为准。*
