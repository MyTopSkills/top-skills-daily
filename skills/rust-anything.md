# 第 41 期 · rust-anything（2026-12-03）

**源码仓库：** https://github.com/erkamyaman/rust-anything
**分类：** 编程提效与方法论
**推荐日期：** 2026-12-03

**一句话定位：** 把你的应用一段一段重写成 Rust，每搬一段都拿原版的真实行为逐条核对——跑起来一模一样才算搬完；支持 TypeScript、Python、Go、Java 等 12 种语言，CLI、HTTP 服务、库全都能搬。

## 为什么选它

- **近 7 天新增约 3,500 星：** hotskills.dev（2026-12-02 更新，按实测 star 增速排名）将其列为当下最热（HOTTEST RIGHT NOW，Heat 9.9）：★ 13.1k（+3.5k / 7 天）。
- **13,120 星，1,092 forks：** GitHub 仓库页实测（2026-12-03 00:56 UTC）：**13,120 stars、1,092 forks**；建仓 2026-11-16，仅 17 天，981 次提交、25 个 release。
- **Trendshift Rust 周榜第 1：** README 内嵌徽章显示 erkamyaman/rust-anything 为 Trendshift 当日与当周 Rust 仓库第 1 名；2026-11-18 GitHub AI 日榜第 2 名（当日新增 822 星）。
- **不是“翻译代码”，而是“行为对账”：** 它不替你写 Rust，而是给你一套“地面真相”：录下原版在真实输入下的行为，逐条重放核对，全部对上才放行——这是它和普通“AI 重写”工具的根本区别。
- **12 种语言、真实代码上验过：** TypeScript/JavaScript、Python、Go、Ruby、Java、C、C#、PHP、Kotlin、PowerShell、Swift；CPython 的 colorsys、Go 的 path、JDK 21 门面等真实代码库上都跑通过（见案例卡）。

## 详细功能描述

rust-anything 解决的问题是：想把应用迁到 Rust 拿性能和内存安全，但整库重写风险太大——AI 直接翻出来的 Rust 看似能跑，行为却可能悄悄变了。它把迁移拆成“一次搬一个单元”，每一步都有可验证的完成标准。

- **一句话核心：** “Migrate your app to Rust, and check it still behaves the same.”（把应用迁到 Rust，并核对它行为依旧。）
- **完成标准是行为，不是测试：** `record` 跑原版代码，录下它在生成输入与给定输入下的返回、抛错与打印；`gate` 通过才算搬完——每条录制用例都对得上（错误类型必须一致，错误文案不比），且 fmt、clippy、`cargo test`、unsafe 检查、桩检查、答案粘贴检查全部通过，你自己的测试也照跑。
- **你的测试变成用例：** `record --from-tests -- npx jest`（或 pytest）跑原版自己的测试套件，记录它对被搬单元的调用；`--pin-clock` 固定时钟与随机数，两边日期相关代码才能对得上。
- **整应用也能搬：CLI 与服务器：** `app record` 记录 CLI（退出码、stdout、stderr、写出的文件）或带 `--http` 记录服务器对每个请求的回答；`app front-door` 搭一个 Rust 前门接管入口、未搬的部分仍走原版；`app wire` 一次搬一个单元，`app replay` 必须保持 100% 且回退率降到零，`app lift` 最后留下一个纯 Rust 应用。
- **副作用也算数：** 搬漏了发 webhook 或邮件必须失败。`app record --effects http,smtp` 把应用指向本地替身，记录每一次对外调用与邮件；`--db-dump "sqlite3 app.db .dump"` 在每个请求后记录数据库；重放时核对 Rust 版做了同样的事。
- **先报告、再动手：** `analyze` 与 `profile` 只出报告不花 token——排好序的迁移计划、真实负载下哪段最热；`go` 一次搬一个单元：找最热函数、搭桥、录制、交给 agent 写 Rust、再构建、比对、过 gate，全部通过才切换上线（TS/JS 与 Python 可原地切换，`disable` 能切回去）。
- **原版还在变？** `app drift` 把原版对着录制重放，列出哪些回答变了；GitHub Action 每次 push 都跑 `gate`。
- **你说了算：** 纠正过的行为用 `rules --add "<rule>"` 记下来，之后每次 agent 提示都带上；所有生成物都在 `<repo>/rust/` 里；`enable` 只在原版文件里改一个可移除的代码块。
- **Agent 接入面：** `rust-anything setup` 一键接进 Claude Code、Codex、Cursor、Gemini CLI 与 OpenCode；任意 MCP 客户端可跑 `rust-anything mcp`；skill 单独安装：`npx skills add erkamyaman/rust-anything`；另有 `.claude-plugin`、`.codex-plugin`、`.agents/plugins`。
- **附赠一本 Rust 入门书：** 仓库自带免费入门书《Rust for Everyone》，每个代码示例都编译跑通过，含简体中文在内 15 种语言。
- **桥接机制：** TS/JS 用 napi-rs 或 wasm-bindgen、Python 用 PyO3、C 用 C ABI、Go 用 cgo、Ruby 用 Magnus、Java 用 JNI。

## 典型应用场景

1. **最热函数提速：** 用 `profile` 找到真实负载下最耗时的函数，`go` 把它搬进 Rust，`bench` 当场对比两边耗时，gate 通过才上线。
2. **整条 CLI 搬进 Rust：** `app record` 录下 CLI 的退出码与输出，`front-door` + `wire` 逐单元迁移，最后 `lift` 成纯 Rust 二进制。
3. **HTTP 服务整体迁移：** `--http` 记录每个请求的回答，`--effects` 连 webhook 与邮件一起核对，数据库用 `--db-dump` 逐请求比对。
4. **旧库重写保行为一致：** 库函数一次搬一个，CPython colorsys 这类真实库 2,400 条用例全过才算完，不靠“看起来对”。
5. **先评估、再决定搬不搬：** `analyze` / `profile` 只出报告不花 token，排好搬哪些单元、有什么风险，团队先看计划再动手。

## 架构说明

README 里没有内嵌的独立架构图文件；架构以下述结构转写，核心是 README 自述的“录制 → 比对 → 门禁”工作流与三层结构，未编造图片链接。README 内含 Trendshift 榜单徽章与下载量徽章，案例卡用其 Languages 表里的真实核验数据。

```
原版应用（TS / Python / Go / Java / C / Ruby …）
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ 录制层（record / app record）                                  │
│ 跑原版真实代码：返回值、抛错、打印、stdout/stderr、副作用          │
│ （HTTP 请求、SMTP 邮件、DB dump）+ --pin-clock 固定时钟与随机数    │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│ 1 搭桥   │───▶│ 2 移植   │───▶│ 3 比对   │───▶│ 4 门禁   │
│ bridge   │    │ agent 写 │    │ diff     │    │ gate     │
│ napi/PyO3│    │ Rust 代码 │    │ 逐条重放 │    │ fmt/clippy│
│ cgo/JNI  │    │ (人或agent)│    │ 录制用例 │    │ 测试/unsafe│
└──────────┘    └──────────┘    └──────────┘    └──────────┘
        ▲              │               │               │
        └────── enable 原地切换上线（可 disable 切回） ──┘
                       │
              ┌────────┴────────┐
              │ 持续保障：drift │ GitHub Action 每次 push 跑 gate
              │ 义务清单：obligations / attest / waive（写 ADR）
              └─────────────────┘
```

- **三层：** 第一层是“录制层”（record / app record，跑原版真实代码攒地面真相）；第二层是“迁移层”（bridge → port → diff → gate 四步，一次一个单元）；第三层是“保障层”（enable/disable 切换、drift 漂移检测、obligations 义务清单、GitHub Action 每次 push 跑 gate）。
- **技术栈（README 自述）：** Rust CLI（crates.io + npm 双渠道分发）、napi-rs / wasm-bindgen、PyO3、C ABI、cgo、Magnus、JNI；MCP 服务器；GitHub Action。
- **关键不变量：** 完成标准永远是行为对账，不是“测试过了”；错误类型必须一致；所有生成物都在 `<repo>/rust/`；决定（attest / waive）永远由人做，MCP 只读不代决。
- **信任边界：** 录制会跑原版真实代码——README 明确警告要在副本上跑、服务器指向测试数据库；`record --sandbox` 与 `app record --sandbox` 可无网络、只读仓库、限 CPU 沙箱运行。
- **热度证据图：** star-history 增长曲线（核实过的图片直链）：https://api.star-history.com/svg?repos=erkamyaman/rust-anything&type=Date

## 安装 / 使用方式

```bash
# 最快上手：把下面这段话贴进你的 coding agent
#   Install Rust Anything with npm i -g rust-anything, then run rust-anything setup.
#   Run rust-anything go -- <slow command of this app> and finish the port
#   until rust-anything gate passes.

# 自己安装：
cargo install rust-anything   # 或：npm install -g rust-anything
rust-anything setup           # 接入 Claude Code、Codex、Cursor、Gemini CLI、OpenCode
rust-anything doctor          # 检查原版需要的运行时，并给出修复办法

# 只装 skill（不装 CLI）：
npx skills add erkamyaman/rust-anything

# 常用命令：
rust-anything analyze <repo>              # 排好序的迁移计划（只报告，不花 token）
rust-anything profile <repo> -- <workload> # 真实负载下哪段最热
rust-anything go -- <workload>            # 搬一个单元：搭桥、录制、移植、比对、过 gate、上线
rust-anything gate <crate>                # 完成标准：全部用例对上 + 检查全过
rust-anything app record --http <app>     # 记录整个服务器的行为
rust-anything app front-door              # Rust 前门接管入口，未搬部分仍走原版
rust-anything app lift                    # 最后留下一个纯 Rust 应用
rust-anything mcp                         # MCP 服务器，供任意 MCP 客户端使用
```

- **前置要求：** Rust 工具链（cargo 安装时）或 Node.js（npm 安装时）；`setup` 会写各 agent 的配置文件。
- **使用步骤：** 安装 → `setup` 接入 agent → `analyze` / `profile` 看计划与热点 → `go -- <慢命令>` 搬第一个单元 → `gate` 通过后 `enable` 上线；整应用则走 `app record` → `front-door` → `wire` → `lift`。
- **注意：** 录制会跑原版真实代码，务必在副本上跑、服务器指向测试数据库，或用 `--sandbox` 沙箱运行；Linux 沙箱路径尚未跑通过（README 自述，见 STATUS）。

## 源码与相关链接

- 源码仓库：https://github.com/erkamyaman/rust-anything
- 官网与文档：https://rustanything.ai/（agent 安装指南：https://rustanything.ai/llms.txt）
- 出品方：Erkam Yaman（个人维护，土耳其；X：@RustAnything、@erkamyaman_ng）
- 许可证：MIT 或 Apache-2.0 双许可（任选其一）
- 实测参考：GitHub 仓库页 https://github.com/erkamyaman/rust-anything（2026-12-03 00:56 UTC：13,120 stars、1,092 forks；建仓 2026-11-16T12:10:36Z；981 commits；25 releases）；近 7 天热度：hotskills.dev（2026-12-02 更新）：★ 13.1k（+3.5k / 7 天），当下最热、Heat 9.9；Trendshift Rust 日榜与周榜第 1；状态：持续维护，2026-12-02 仍有更新

## 抖音文案

- 标题：17 天涨 1.3 万星的 Rust 搬家神器
- 正文：rust-anything 帮你把应用一段一段重写成 Rust，每搬一段都拿原版的真实行为逐条核对，跑起来一样才算数，支持 TS、Python、Go、Java 等 12 种语言。建仓 17 天已涨到 13,120 星，源码在 erkamyaman/rust-anything。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Rust
- 发布由用户手动操作。

## YouTube 文案

- Title: This Skill Rewrites Your App in Rust — Piece by Piece, Verified
- Description: rust-anything ports your app to Rust one unit at a time, checking every port against the original's recorded behavior — a port only ships when `gate` passes. 12 languages supported, 13,120 stars in 17 days. Source: erkamyaman/rust-anything.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Rust
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2128300237580300378)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-03 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-03）实测，星数会持续增长，请以仓库页面实时数据为准。*
