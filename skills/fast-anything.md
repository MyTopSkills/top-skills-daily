# 第 36 期 · fast-anything（2026-11-28）

**源码仓库：** https://github.com/EL4CTEO/fast-anything
**分类：** 编程提效与方法论
**推荐日期：** 2026-11-28

**一句话定位：** 别把整个项目重写成 Rust，只把最慢的 5% 交给 coding agent 用 Rust 重写——先找到热点函数、再录真实调用、验证结果一致才启用，错了能一键回滚。

## 为什么选它

- **7 天 4,466 星，还在涨：** GitHub 仓库页实测（2026-11-28 00:56 UTC）：**4,466 stars、318 forks**，MIT 许可证；建仓 2026-11-21，251 次提交、20 个 release。第三方 agent skills 雷达（ramishaheen.cloud，数据截至 2026-11-27 06:15 UTC）统计为 4,298 星，是**近 30 天新建的 agent skills 项目里星数第一**，一天后又涨约 170 星。
- **登上 Hacker News 首页：** heatdrop.ai（2026-11-23）记录：HN 首页 180 分、151 条评论；同日 navsplace 记录仓库已达 2.1k 星并发布 v0.8.0。
- **新角度：** 往期多是“让 agent 更会写代码/更会查数”的技能，fast-anything 补上的是“让 agent 把代码变快”——性能优化这个最怕改错的活，它用“只改一个函数 + 真实调用回放验证”把风险锁住了；且它自带 Claude Code / Codex 插件、MCP 服务器与一个官方 agent skill（`skills/fast-anything`），属于 agent skills 生态的新成员。
- **独立实测背书，不只 README 自说自话：** dev.to（frankchu）实测自己的 Python 模糊去重：10.06 秒 → 129 毫秒，**78×**，只改了一个函数、48 行 Rust；aliirz.com（2026-11-23）用 fast-anything 0.8.0 在自己博客段落去重上实测 3.6×，同一份示例复现出 150×——快慢取决于热点本身有多集中，工具不夸大。
- **出品方：** 个人开发者 EL4CTEO；npm 包 `@el4cteo/fast-anything`，crates.io 同名。

## 详细功能描述

fast-anything 解决的问题是：“用 Rust 重写”这句玩笑话人人都听过，但真重写整个项目的代价没人付得起——几个月工期、两套代码库一起维护。它的思路是反过来的：**只动最慢的那 5%，一次只动一个函数，而且每一步都有证据。**

- **Scan（找热点，诚实地找）：** 用你平时跑应用的命令跑一遍（如 `fast-anything scan -- python app.py`），按耗时 × 可移植性给函数排队，标出“port it”的目标。低于总耗时 2% 的函数直接跳过——改了也看不出差别。不能移植的（I/O、随机数、全局变量、入口脚本里的函数）会明确标出原因，而不是悄悄跳过；dev.to 实测里 `make_names` 因用 `random.Random` 被标为非确定性、原样保留。
- **Port（录真实调用，生成任务书）：** `fast-anything port <id>` 重跑应用，录下该函数最多 500 次真实调用，生成单函数 Rust crate（`.fast/ports/<id>/`，含 stub `src/lib.rs` 与 `TASK.md`）。TASK.md 里是原始源码、录下的调用与硬规则：语义必须一致（Unicode 按码点比较、浮点误差 1e-9 以内、原函数会抛错的地方也要抛错）。然后由 coding agent（Claude / Codex，或任意能读 stdin 提示词的命令）写 Rust。
- **Verify（验证：回放，不是感觉）：** `fast-anything verify` 以 release 模式构建，对录下的每一次调用逐一回放比对；外加边界用例（NaN、±无穷、-0.0、空输入、非 ASCII、更大输入），由原函数现场作答。每 5 次调用抽 1 次扣下不给 agent 看，防止端口针对见过的输入“作弊”。全部通过才允许启用；比原函数还慢的端口直接拒绝启用——README 坦承：只移植内层 Levenshtein 循环时，函数快 35×、整应用只快 1.9×，因为每秒跨越语言边界上百万次；所以它改移植最外层循环，让应用只跨一次边界。
- **Enable / Disable（一键启用、一键回滚）：** `fast-anything enable` 把 Rust 接进来，`disable` 或环境变量 `FAST_ANYTHING_DISABLE=1` 随时跑回原版。原函数一行不改——启用只是在模块末尾追加一段带标记的导入块，导入失败时自动回落到 Python 实现。
- **Bench / Report（测整应用，出 PR 卡片）：** `bench` 交错跑原版与 Rust 版、取中位数，并做 A/A 噪声对照；`report` 生成 Markdown + SVG 卡片，可直接贴进 PR。
- **语言覆盖 11 种：** Python 3.10+（PyO3）、JavaScript / TypeScript（node 22+、bun、deno，napi-rs）、Ruby 3.3+、Java 22+、Kotlin、Go 1.22+、PHP 8.1+（FFI）、C / C++、C# / .NET 8+、R 4.0+。Python 与 JS/TS 用原生绑定，其余语言经一个 C 入口点调用，无需额外头文件与工具。只移植顶层、确定性的纯函数（数字、字符串、列表、字典、数组）；`scan` 会说明其余函数为什么暂时移不动。
- **Android 只排队、不移植：** `fast-anything scan --android com.example.app` 经 adb 用 simpleperf 在真机上排应用自身方法名次，ART 时间不与宿主机时间比较，代码不移植。
- **三种接法：** CLI（`npm i -g @el4cteo/fast-anything` 或 `cargo install fast-anything`，`fast-anything doctor` 检查运行环境与 Rust）；Claude Code 插件（`/plugin marketplace add EL4CTEO/fast-anything`）、Codex 插件（`codex plugin marketplace add EL4CTEO/fast-anything`）；MCP 服务器（`claude mcp add fast-anything -- fast-anything mcp`，工具为 `fast_scan / fast_port / fast_verify / fast_enable / fast_bench / fast_report`）；官方 skill 在 `skills/fast-anything/SKILL.md`，教任意 agent 走 scan → port → 写 Rust → verify → enable 的循环。
- **一张提醒（独立实测的保留意见）：** aliirz.com 的实测指出，verify 的保证只覆盖“录下的调用”——他的一份端口 35/35 录制检查全过，但用 2 万个随机输入一 fuzz，有 16.7% 与 Python 原版不一致（后手工修了两处才对齐）。dev.to 也遇到生成 stub 编译不过（PyO3 签名问题，需把参数改成具体类型）。也就是说：**它证明的是“在真实流量上结果一致”，不是“在所有输入上都一致”**；上线关键路径前，值得再补一轮自己的 fuzz 或单测。

## 典型应用场景

1. **Python 数据处理太慢，又不敢大改：** 模糊去重、文本清洗、批量算分这类纯函数热点，scan 一眼定位，改一个函数就从 4.91 秒降到 42 毫秒，其余代码零改动。
2. **老项目想上 Rust，但怕改错：** 一次只动一个函数，每次都有 500 次真实调用 + 边界用例背书，启用前全过才放行，失败随时 `disable` 回滚。
3. **想验证“重写 Rust 到底值不值”：** 先 `scan` 看热点占比——热点不到 2% 就别折腾；热点集中再动手，bench 用中位数 + 噪声对照说话，不凭感觉。
4. **多语言团队统一提速：** 同一套流程覆盖 Python、TS、Go、PHP、Ruby、Java 等 11 种语言，agent 按 TASK.md 写 Rust，reviewer 只看 verify 报告与 bench 数字。
5. **给 PR 附一张可信的提速证据：** `report` 生成 Markdown + SVG 卡片，before/after 数字与复现方法（`examples/` 目录）一起贴进 PR，reviewer 能自己跑。

## 架构说明

README 里没有内嵌的架构图（实测 2026-11-28），但仓库 `docs/assets/` 里有两张真实动图：`demo.gif`（`fast-anything go` 全流程演示）与 `verify.gif`（verify 抓到错误端口的演示）。架构按下述循环转写，未编造图片链接。

```
你的应用（照常用法跑：python app.py / node app.ts / go run . …）
        │  scan：采样画像，按 耗时 × 可移植性 排队
        ▼
┌─────────────────────────────────────────────────────────┐
│ fast-anything CLI（Rust 编写，npm / cargo 安装）          │
│  scan → port → verify → enable/disable → bench → report │
│  每个命令都支持 --json                                    │
└──────┬──────────────────────┬──────────────────┬────────┘
       │ port：录 ≤500 次      │ verify：release   │ enable：在模块末尾
       │ 真实调用，生成        │ 构建 + 逐条回放    │ 追加标记导入块，
       │ .fast/ports/<id>/    │ + 边界用例，      │ 失败自动回落原实现
       │   ├─ src/lib.rs      │ 每 5 次扣 1 次    │
       │   └─ TASK.md         │ 不给 agent 看     │
       ▼                      ▼                   ▼
  coding agent（Claude / Codex / 任意 stdin 提示词命令）
       │ 按 TASK.md 写单函数 Rust crate
       │ （Python/JS 走 PyO3 / napi-rs 原生绑定；
       │  其余语言走一个 C 入口点，无额外头文件）
       ▼
  Rust 工具链（cargo）—— porting 需要，scan 只需要应用运行时
        │
        ▼
  回滚：FAST_ANYTHING_DISABLE=1 或 fast-anything disable <id>
```

- **两阶段：** 第一阶段定位与取证（scan 画像 + port 录调用、写任务书）；第二阶段写码与放行（agent 写 Rust → verify 回放验证 → enable 启用 → bench 测整应用 → report 出 PR 卡片）。
- **信任边界：** verify 是唯一的放行关口——没通过 verify 的端口不能 enable；比原函数慢的端口即使通过也被拒绝；录制文件不可编辑（SKILL.md 明确：Never edit the recordings）。
- **跨语言边界策略：** 移植最外层循环而非内层小函数，应用一次跨入 Rust、而不是每秒上百万次；这是 README 用数字讲清的关键设计（内层循环 35× 函数加速只换来 1.9× 整应用加速）。
- **可复现：** README 的 Results 表全部来自 `examples/` 目录，i5-10500 / Windows 11 实测（C 与 C++ 在 GitHub Actions Linux runner 上）；独立实测 dev.to（78×）与 aliirz.com（示例 150×、自有负载 3.6×）在各自机器上复现了同一量级。

## 安装 / 使用方式

```bash
# 安装（二选一）
npm i -g @el4cteo/fast-anything      # 或：cargo install fast-anything
fast-anything doctor                 # 检查应用运行时与 Rust 是否就绪

# 一条命令走完：找热点 → agent 移植 → 验证 → 启用
fast-anything go --agent claude -- python app.py
# --agent 可填 claude、codex，或任意能读 stdin 提示词的命令；
# 应用命令照你平时的跑法：node app.ts、go run .、gradle run、dotnet run …

# 分步走（每步都可 --json）
fast-anything scan -- python app.py   # 画像并给函数排队，标出“port it”
fast-anything port <id>              # 录 ≤500 次真实调用，生成 crate + TASK.md
# → agent 按 TASK.md 写 src/lib.rs（Rust）
fast-anything verify <id>            # 构建并回放全部调用 + 边界用例，全过才放行
fast-anything enable <id>            # 启用；随时 fast-anything disable <id> 回滚
fast-anything bench                  # 测整应用：原版 vs Rust，中位数 + A/A 噪声对照
fast-anything report                 # 生成 Markdown + SVG 卡片，贴进 PR

# 插件 / MCP 接法
# Claude Code：/plugin marketplace add EL4CTEO/fast-anything，再 /plugin install fast-anything@fast-anything
# Codex：codex plugin marketplace add EL4CTEO/fast-anything
# MCP：claude mcp add fast-anything -- fast-anything mcp
# Skill：仓库 skills/fast-anything/SKILL.md，任意 agent 可直接学这套循环
```

- **前置要求：** scan 只需要应用自身的运行时；porting 需要 Rust（rustup）；`fast-anything doctor` 会逐项检查。
- **注意：** 只移植顶层确定性纯函数；低于总耗时 2% 的函数不值得动；verify 的保证覆盖录下的真实调用与边界用例，关键路径上线前建议再补一轮自己的 fuzz 或单测（见上文保留意见）。

## 源码与相关链接

- 源码仓库：https://github.com/EL4CTEO/fast-anything
- 官方 skill：https://github.com/EL4CTEO/fast-anything/blob/main/skills/fast-anything/SKILL.md
- npm 包：https://www.npmjs.com/package/@el4cteo/fast-anything
- 作者 / 出品方：EL4CTEO（个人开发者）
- 许可证：MIT（仓库页实测，2026-11-28）
- 实测参考：GitHub 仓库页 https://github.com/EL4CTEO/fast-anything（2026-11-28 00:56 UTC：4,466 stars、318 forks；建仓 2026-11-21T14:40:27Z；251 commits；20 releases）；近 30 天新建 agent skills 项目星数第一：ramishaheen.cloud agent skills radar（2026-11-27，数据截至 06:15 UTC：4,298 星）；HN 热度：heatdrop.ai（2026-11-23：HN 首页 180 分、151 条评论）；独立实测：dev.to frankchu（78×，10.06s → 129ms，48 行 Rust）、aliirz.com（2026-11-23：示例 150×、自有负载 3.6×，并指出 verify 只覆盖录制调用的局限）

## 抖音文案

- 标题：只改 5% 的代码，速度快 116 倍？
- 正文：fast-anything 是给 coding agent 的提速工具：先找到最耗时的函数，再让 agent 只把这一个函数用 Rust 重写，还会拿真实调用回放验证、错了不启用。7 天 4,466 星，源码在 EL4CTEO/fast-anything。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Rust
- 发布由用户手动操作。

## YouTube 文案

- Title: Change 5% of Your Code. Go 116× Faster.
- Description: fast-anything finds the slowest 5% of your app and has your coding agent port just those functions to Rust — then proves the port gives identical results on real recorded calls before switching it on. 4,466 stars in 7 days. Source: EL4CTEO/fast-anything.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Rust
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2126487219229614416)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-01 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-11-28）实测，星数会持续增长，请以仓库页面实时数据为准。*
