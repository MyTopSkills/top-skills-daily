# 第 45 期 · Visualize（2026-12-07）

**源码仓库：** https://github.com/Aaryan1524/Visualize
**分类：** 其他
**推荐日期：** 2026-12-07

**一句话定位：** 一句话就能变出会动的 3D 讲解，图还经过双重验算——喷气发动机、光刻机、火箭，都能转着讲，还带配音。

## 为什么选它

- **本周涨幅榜第 1，新上榜：** hotskills.dev 本周涨幅榜（2026-12-07 00:56 UTC 抓取，按 7 天 star 增速排名，7 天至 12 月 6 日）将其列为第 1 名，NEW：★ 约 1.1k，**+552.3% / 7 天**，是本周涨得最快的 agent skill。
- **1,161 星，134 forks：** GitHub 仓库页实测（2026-12-07 00:57 UTC）：**1,161 stars、134 forks、4 watchers**；建仓 2026-11-11，253 次提交，当前 commit 3818769，4 个 release，版本 3.2.0。
- **7 天新增 894 星：** findpicked 2026-12-06 数据：+894 星 / 7 天（当时 1,060 星）；按 hotskills +552.3% 倒推，一周前约 180 星 → 12 月 6 日约 1,060 星 → 12 月 7 日实测 1,161 星。
- **领域全新：** 前 44 期没有“可视化讲解 / 教育”类 skill；与第 27 期 diagram-design（静态架构图）不同，这是可交互 3D/2D 讲解 + 离线语音 + 动手挑战，面向“讲明白一个东西怎么工作”。
- **12 个 showcase 课例全部可在线打开：** Raptor 火箭发动机、涡扇发动机、Helion 聚变、V6 内燃机、ASML EUV 光刻机、Mechazilla 回收塔、Neuralink N1、NVIDIA Vera Rubin NVL72、变形 eVTOL、Tesla Roadster 推进器、音乐会大钢琴、线粒体 ATP——均有 aaryan1524.github.io 的交互课链接，README 里还有涡扇发动机的 HD 演示 MP4（1280×800）与带声旁白游览 MP4。

## 详细功能描述

Visualize 解决的问题是：想讲明白一个东西怎么工作——发动机、算法、芯片、火箭——光靠文字和静态图讲不清，AI 随手画的图又不敢信。它让 agent 按一套固定流水线，把一句话提示变成一份能转、能听、能动手试的交互讲解，而且每张图都经过验算。

- **一句话核心：** “Turn a one-line prompt into an interactive, voice-guided 3D cutaway or tactile explainer you can actually trust.”（一句话提示，变成可交互、有语音引导的 3D 剖面讲解，而且值得信。）
- **两条渲染引擎 + 一个导演壳：** `src/studio/router.mjs` 按主题自动分流，包在一个统一无框导演壳 `src/studio/director.mjs` 里（管遥测、聚焦/揭示、标注、挑战）。
  - **Engine A — 3D 物理 CAD 工作室**（`src/studio/engine-a.ts`）：Three.js 正交投影陶土质感 + `EdgesGeometry` + `RoomEnvironment` + 程序化 GLSL 体积着色器（`airVolume` 雾、`jetPlume` 马赫环排气、体积 `combustorRing` 火焰）；面向一切物理对象、机器、流体/热/光学设备、硬件、器官；17 种图元：`cutawayCylinder`、`bladeRing`、`combustorRing`、`shaft`、`pipe`、`spring`、`gear`、`glassVessel`、`liquidVolume`、`gasVolume`、`pistonPlunger`、`mistCone`、`airVolume`、`jetPlume`、`flowRibbon`、`boxPlate`、`baseMount`。
  - **Engine C — 2D 触感概念工作室**（`src/studio/engine-c.ts`）：Braun/Rams 触感仪器风，暖绘图纸（`#f6f5f0`）/ 黑曜石深色（`#111317`）；面向算法、数据结构、协议、分布式系统、ML/Transformer、数学、金融、电路；5 种图元：`strip`（开关板阶段/按键）、`track`（带升弧弹簧重排与淘汰的铣削轨道）、`flowPipe`（数据包通道）、`arcLink`（单活动线程贝塞尔弧）、`stageNode`。
- **6 步工作室流水线（SKILL.md Studio v3.1）：** 1 ROUTE & SCAFFOLD（`new-studio.mjs` 自动选引擎搭架子）→ 2 BUILD & TEST（写带测试的 `simModel()`、60–140 行 `scene.mjs`、5–7 步 `build.mjs`）→ 3 CHROME GATE（`check-studio.mjs` 验零错误、有效遥测、标注、变体与主题）→ 4 DUAL VERIFIERS（两个并行只读 fresh-context 审稿人：概念审计 + 视觉总监）→ 5 REVIEW SEAL（`studio-review.mjs verify`：SHA-256 锁 + 通过的 Chrome 印章）→ 6 VOICE & SHIP（离线 Kokoro TTS 旁白 `studio-voice.mjs` + 最终独立 HTML 打包）。
- **为什么不瞎编：** 零自我评分——`studio-review.mjs` 生成两份互不相见的 fresh-context 审稿 brief（一个只审 `model.mjs` + 配置、不看截图；一个只看 4 张新鲜 PNG、不看代码），用 SHA-256 哈希绑定 HTML 与 Chrome 检查印章；零吞错——`check-studio.mjs` 遇未捕获错误、未知聚焦/镜头目标、`NaN` 或 `?` 遥测、碰撞/裁切的标注立即失败。
- **内置护栏：** 颜色锁——结构硬件只用 4 个单色 token（`clayLight`、`clayMid`、`clayDark`、`graphite`），饱和色（`orange`、`cobalt`、`ember`、`teal`、`gold`）只留给焦点高亮与不可见的力（气流、火焰、压力、液体、活动数据包）；单源真理 `simModel`——一个纯函数驱动 3D/2D 动画、右上角安静遥测与 Now You Try 挑战实时验证，零算术漂移；影院极简 chrome——≥85% 画布无遮挡、Dim & Illuminate、渐进揭示、每步最多 2 条标注（碰撞已解算）、浮动字幕条、底部紧凑药丸 dock。
- **产出：一份独立离线 HTML 文件**（`studio-page.mjs` 打包）：可交互 3D 轨道旋转或触感 2D 仪器、浅色/深色主题、实时等宽遥测、离线 Kokoro 语音讲解、What-If 变体、Tune 滑杆、经模型验证的 Now You Try 挑战。
- **旗舰案例：涡扇发动机 7 步 3D 剖面演示**（由 `/visualize explain how a jet engine works` 生成）：转动的陶土叶片、体积雾化旁通气流、闪烁环形燃烧室火焰、炽热红橙尾气、客机 8:1 ↔ 战斗机 1:1 形态切换、深色黑曜石工作室模式；README 内嵌 HD 演示 MP4（1280×800）与带声旁白游览 MP4。
- **三个官方示例工程：** `examples/turbofan-studio/`（旗舰 Engine A：高旁通涡扇，`airVolume` + `jetPlume`）、`examples/venturi-atomizer/`（旗舰 Engine A：文丘里雾化器剖面，`mistCone`）、`examples/lru-studio/`（旗舰 Engine C：触感 O(1) LRU 缓存，升弧弹簧轨道）。
- **支持的 agent：** Claude Code、Codex、Antigravity（CLI/App），遵循 Agent Skills 开放标准；仓库自带 690+ 测试（`npm test`）与严格 TypeScript 检查（`npm run typecheck`）。
- **它不会做的事（README Limits 明说）：** 桌面优先——独立页面能在手机打开，但交互 3D 轨道 + dock 布局主要为 1280×800+ 桌面视口调校；天生细致——建可验证的仿真模型、3D CAD 或触感 2D 场景、无头 Chrome QA、双 fresh-context 评审、离线语音，是一次多步运行，不是即时一键 SVG。

## 典型应用场景

1. **讲透一台机器：** `/visualize explain how a jet engine works` → 7 步 3D 剖面，从风扇、旁通涵道到燃烧室、尾喷，一步步转着看。
2. **讲清一个算法：** `/visualize explain how an LRU cache achieves O(1) lookup and eviction` → 触感 2D 仪器，滑轨 + 升弧弹簧重排，看懂 O(1) 从哪来。
3. **给孩子讲科学：** 火箭发动机、线粒体怎么造 ATP、钢琴怎么击弦——边转边听语音，单文件离线就能打开。
4. **给团队讲系统：** TCP 三次握手与快速重传、Transformer 自注意力如何跨 token 分配上下文、多智能体编排，会议上直接投屏讲。
5. **做课程 / 科普内容：** 产出就是一份离线 HTML，带语音与动手挑战，直接发给学生或嵌进课程页，不用搭服务器。

## 架构说明

README 里没有内嵌的独立架构图文件（架构以引擎对照表 + 6 步流水线代码块呈现）；架构以下述结构转写，核心是 README 自述的“路由器 + 双引擎 + 导演壳 + 6 步流水线 + 单文件产出”结构，未编造图片链接。案例卡用核实过的 README 真实演示数据。

```
你的一句话提示（/visualize explain how a jet engine works）
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ 路由层：src/studio/router.mjs —— 按主题自动选引擎                   │
│ 物理对象 / 机器 / 流体 / 硬件 / 器官 → Engine A；算法 / 协议 /        │
│ 系统 / 数学 / 金融 / 电路 → Engine C                              │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ Engine A — 3D 物理 CAD 工作室（src/studio/engine-a.ts）            │
│ Three.js 正交投影陶土质感 + EdgesGeometry + RoomEnvironment +      │
│ 程序化 GLSL 体积着色器（airVolume 雾、jetPlume 马赫环排气、            │
│ combustorRing 火焰）；17 种图元（cutawayCylinder、bladeRing、         │
│ combustorRing、shaft、pipe、spring、gear、glassVessel…）           │
├──────────────────────────────────────────────────────────────┤
│ Engine C — 2D 触感概念工作室（src/studio/engine-c.ts）              │
│ Braun/Rams 触感仪器（暖绘图纸 #f6f5f0 / 黑曜石 #111317）；            │
│ 5 种图元（strip、track、flowPipe、arcLink、stageNode）               │
└──────────────────────┬───────────────────────────────────────┘
                       ▼  统一无框导演壳 director.mjs：遥测、聚焦/揭示、标注、挑战
┌──────────────────────────────────────────────────────────────┐
│ 6 步流水线（SKILL.md Studio v3.1）：分流搭架 → 建模型+测 →             │
│ Chrome 门禁 → 双 fresh-context 审稿 → SHA-256 封印 → 离线配音出片      │
│ 单源真理 simModel：一个纯函数驱动动画、遥测、挑战验证，零算术漂移         │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 产出：一份独立离线 HTML（studio-page.mjs 打包）                       │
│ 交互 3D 轨道 / 触感 2D · 浅/深主题 · 实时遥测 · 离线 Kokoro 语音        │
│ What-If 变体 · Tune 滑杆 · 模型验证的 Now You Try 挑战                │
└──────────────────────────────────────────────────────────────┘
        ▲
        │  脚本：new-studio / check-studio / studio-review / studio-voice
        │  校验：npm test（690+ 测试）· npm run typecheck
        └──────────────────────────────────────────────────────
```

- **四层：** 第一层是“路由层”（按主题自动选引擎）；第二层是“双引擎层”（Engine A 3D CAD 与 Engine C 2D 触感，颜色与图元各自锁定）；第三层是“导演壳 + 6 步流水线”（遥测、标注、挑战、双审稿、SHA-256 封印）；第四层是“产出层”（一份离线 HTML，语音与挑战都在里面）。
- **技术栈（README 自述）：** TypeScript（Node 24+ 原生类型剥离直接运行）、Three.js、程序化 GLSL、Kokoro TTS（离线，首次下载约 90MB）、无头 Chrome QA；支持 Claude Code、Codex、Antigravity。
- **关键不变量：** 颜色锁（结构件只用 4 个单色 token）；simModel 单源真理（动画、遥测、挑战同一函数，零漂移）；双审稿人互不相见、SHA-256 封印；check 遇错即停，不吞运行时错误。
- **信任边界：** 桌面优先（手机能打开但 3D 轨道 + dock 主要为桌面视口调校）；多步运行、非即时出图；审稿人是 fresh-context 的 agent 评审，README 未声称人工专家背书；Codex 沙箱可能拦住 headless Chrome 检查，可在沙箱外手动跑。
- **热度证据图：** star-history 增长曲线（核实过的图片直链，curl -L 验证 200）：https://api.star-history.com/svg?repos=Aaryan1524/Visualize&type=Date

## 安装 / 使用方式

```bash
# Claude Code
git clone https://github.com/Aaryan1524/Visualize.git ~/.claude/skills/visualize && cd ~/.claude/skills/visualize && npm install

# Codex
git clone https://github.com/Aaryan1524/Visualize.git ~/.agents/skills/visualize && cd ~/.agents/skills/visualize && npm install

# Antigravity (CLI)
git clone https://github.com/Aaryan1524/Visualize.git ~/.gemini/config/skills/visualize && cd ~/.gemini/config/skills/visualize && npm install

# 常用问法（新开一个 agent 会话）：
/visualize explain how a jet engine works
/visualize explain how a V6 internal combustion engine works
/visualize explain how an LRU cache achieves O(1) lookup and eviction
/visualize explain how transformer self-attention routes context across tokens
```

- **前置要求：** Claude Code、Codex 或 Antigravity 任一；Node.js 24+（构建与检查）；Chrome / Chromium（视觉与运行时 QA）；首次旁白下载约 90MB Kokoro 语音模型，之后完全离线。
- **使用步骤：** 克隆到 agent 的 skills 文件夹 → `npm install` → 新开会话问一句 → 得到一份独立离线 HTML（可交互 3D/2D + 语音 + 挑战）；更新随时 `git pull`。
- **注意：** 桌面优先，手机能打开但 3D 轨道 + dock 主要为桌面视口调校；出品是多步运行，不是即时一键出图；Codex 沙箱可能拦住 headless Chrome 检查，可在沙箱外手动跑 `check-studio.mjs`。

## 源码与相关链接

- 源码仓库：https://github.com/Aaryan1524/Visualize
- 作者：Aaryan（Aaryan1524；© 2026 Aaryan）
- 出品方：个人维护
- 许可证：MIT
- 实测参考：GitHub 仓库页 https://github.com/Aaryan1524/Visualize（2026-12-07 00:57 UTC：1,161 stars、134 forks、4 watchers；建仓 2026-11-11T00:46:03Z；253 commits；当前 commit 3818769；4 个 release；版本 3.2.0）；近 7 天热度：hotskills.dev 本周涨幅榜（2026-12-07 更新）：第 1 名（NEW）、+552.3% / 7 天；findpicked（2026-12-06 数据）：7 天新增 894 星；星数轨迹：约一周前约 180 星（按 +552.3% 倒推）→ 2026-12-06 约 1,060 星（findpicked）→ 2026-12-07 实测 1,161 星；状态：持续维护（建仓不到一个月已发 4 个 release，版本 3.2.0）

## 抖音文案

- 标题：一句话，喷气发动机自己转起来讲课了
- 正文：Visualize 是个一句话变 3D 讲解的 skill：喷气发动机、光刻机、火箭都能变成能转动的 3D 剖面图，还带语音讲解和动手挑战。图不是瞎画的——先过运行模型验算，再过两位独立审稿人。一周涨了 552%，已经 1,161 星，源码在 Aaryan1524/Visualize。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #3D可视化
- 发布由用户手动操作。

## YouTube 文案

- Title: One Line Turns a Jet Engine Into a 3D Lesson
- Description: Visualize turns a one-line prompt into an interactive, voice-guided 3D cutaway: jet engines, lithography machines, rockets — spinnable, narrated, and checked against a running model plus two independent reviewers. Up 552% this week, 1,161 stars. Source: Aaryan1524/Visualize.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #3DVisualization
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2129751793404174341)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-07 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-07）实测，星数会持续增长，请以仓库页面实时数据为准。*
