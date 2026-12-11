# 第 49 期 · HyperFrames（2026-12-11）

**源码仓库：** https://github.com/heygen-com/hyperframes
**分类：** 设计与 UI
**推荐日期：** 2026-12-11

**一句话定位：** 写 HTML，就能剪出 MP4——不用时间线、不用 React，agent 直接把网页写成一支确定性的视频。

## 为什么选它

- **本周涨星全站 skill 第一：** selan-ai 每日更新的 Claude Code skill 榜（2026-12-10 更新）：HyperFrames 本周涨 **+3,167 星**，排本周第一；本月涨 +16,251 星，同样居前。GitHub 仓库页实测（2026-12-11 00:56 UTC）：**98,389 stars、9,425 forks、226 watchers**。
- **新热 + 经典更新双达标：** 仓库建于 2026-03-10，已是 9 个月、8,974 次提交、721 个 release 的成熟项目，但最近一周仍在高速涨星——不是昙花一现的新仓，而是持续迭代中的头部项目（本周 415 次提交、38 位贡献者、17 个 release，见 selan-ai 本周榜）。
- **品类新：** 前 48 期有设计类、视频生成类 skill（第 35 期 rea-video、第 42 期 apple-design-skill、第 47 期 awesome-design-md、第 48 期 pixelcore），但没有一个是"视频剪辑 + 渲染引擎"：HyperFrames 是第一期教 agent 用写代码的方式剪视频、且渲染结果完全确定性的 skill。
- **与本系列直接相关：** 它的核心能力正是"HTML 写视频、逐帧渲染出 MP4"——和本系列每天做的竖屏卡片视频是同一类工作流，读者装完就能自己复现类似的自动化出片流程。
- **大厂出品 + 生产验证：** HeyGen 官方出品，Apache 2.0 开源；README 明确写着已在 HeyGen 生产环境使用，社区采用者包括 tldraw、TanStack。

## 详细功能描述

HyperFrames 解决的问题是：AI 生成视频要么是一次性的黑盒成片（改一句台词就得重抽），要么得学一整套专业剪辑软件。它反过来——**视频就是一个 HTML 文件**：用 `data-start`、`data-duration`、`data-track-index` 这些 data 属性标定每个元素的出场时间、时长和轨道，用 GSAP、CSS、Lottie、Three.js、Anime.js 或 WAAPI 做"可定位（seekable）"动画，渲染器在无头 Chrome 里逐帧 seek、再用 FFmpeg 编码成 MP4。**同一份输入，次次渲染出同一支片子**——可进 CI、可做回归测试、可自动化批量出片。

- **一句话核心：** "The open-source AI video editor: create, edit, remake. Write HTML. Render video. Built for agents."（开源 AI 视频编辑器：创作、剪辑、翻拍。写 HTML，渲染视频，为 agent 而生。）
- **9 个 skill（6 个核心 + 3 个按需）：**
  - 核心：`/hyperframes`（必先读：渲染契约与制作循环，含格式、动效、字幕、整片与分镜参考）、`/hyperframes-cli`（脚手架、检查、看帧、改时间线、预览、本地/云端渲染、分享、项目历史、从构建或渲染失败中恢复）、`/hyperframes-registry`（约 450 个现成块与组件：转场、叠加层、标题、动态字幕、图表、地图、3D、运镜——先查再手写）、`/media-use`（为视频找或造一切媒体：音乐、音效、图片、图标、logo、配音、数字人、生成视频、字幕、抠像、调色）、`/reverse-any-video`（把任意视频文件重建成可编辑的 HyperFrames 工程，逐帧对照原片校验）、`/style-sampling`（五种已验证的系列风格一键出新集：拼贴讲解、财经讲解、动画科学讲解、3D 品牌讲解、3D 真实犯罪）。
  - 按需：`/figma`（把 Figma 资产、品牌 token、组件、分镜帧带进视频）、`/slideshow`（演示文稿/路演 Deck：分 slide、碎片揭示、分支、热点导航、带讲稿的演示模式，输出可导航 Deck 而非 MP4）、`/remotion-to-hyperframes`（把 Remotion 等工具的现有视频代码或素材搬进来，逐帧验证）。
- **四种用法：** ① 浏览器里的 HyperFrames Studio（免安装，描述视频或丢入素材，内置 agent 制作剪辑；新账号一次送 20,000 credits）；② Studio 桌面应用（Mac/Windows/Linux，免费档）；③ 自己的 coding agent 或 CLI（Claude Code、Codex、Cursor、Gemini CLI 等，`npx skills add heygen-com/hyperframes`）；④ Claude、ChatGPT 或 Grok 对话里直接做视频（beta）。
- **Frame.md——为镜头重写设计系统：** 每个品牌都有 `design.md`，但没有一个是为镜头写的。`frame.md` 是缺失的翻译层：拿网页设计规范、按同一套 token 和规则、为画面重新倒置改写，输出一份整个工具链都能读的 `DESIGN.md` 超集；原子不变，组合自由，数字来自脚本。
- **Catalog 约 450 个块：** `npx hyperframes add flash-through-white`（shader 转场）、`npx hyperframes add instagram-follow`（社交叠加层）、`npx hyperframes add data-chart`（动态图表）——都是可编辑的源码，不是黑盒。
- **社区 skill：** `camera-3d-captions`（说话人周围的 3D 字幕）、`vox-explainer`（拼贴讲解）、`p5-paint-animation`（手写与涂抹动画）、`prod-by-claude`（现场编程音乐视频）、`session-story` / `day-in-my-life`（把 agent 会话拍成电影）、`duo`（双屏手机梗图）、`x-posting-license`（任意 X 账号的身份证视频）。
- **它不会做的事：** 不要求 React、不要求打包步骤（`index.html` 直接就能播、直接就能预览）；不收按次渲染费、无商用门槛（Apache 2.0）；不做一次性的黑盒生成——改标题、改节奏、改字幕都只改那一处。

## 典型应用场景

1. **口播视频按脚本剪辑：** 把一段 talking-head 录像丢进 Studio，按台词文本改剪辑点、加动态字幕、加音乐——改的是脚本，不是时间线。
2. **手机素材剪成社交短片：** 自己拍的手机片段，加字幕、文字钩子、快节奏剪辑，改一版只要一句话，适合 TikTok / Instagram 的品牌 UGC。
3. **官网链接一键生成产品发布片：** 把公司网址粘贴给 agent，从网站内容直接生成产品演示、教程或发布视频。
4. **数据可视化与图表竞速：** 用 Catalog 里的图表与地图块做数据可视化、图表竞速、地图动画，数字变化全由代码驱动。
5. **把喜欢的视频翻拍成自己的：** `/reverse-any-video` 把任意视频重建成可编辑工程，逐帧对照校验后改成自己的版本；Remotion 工程也可以直接搬进来继续改。

## 架构说明

README 里没有内嵌的独立架构图文件（架构以"How It Works + HyperFrames Stack + Packages"三节的文字结构呈现）；下面按仓库原文讲清它。

```
你的指令（"用 /hyperframes 做一段 10 秒产品介绍：标题淡入、背景视频、轻音乐"）
        │
        ▼
┌──────────────────────────────────────────────────────────────┐
│ Skill 层（9 个 skill，教 agent 视频制作模式）                      │
│ /hyperframes（渲染契约 + 制作循环，先读它）→ /hyperframes-cli      │
│ → /hyperframes-registry（约 450 个现成块，先查再手写）              │
│ → /media-use（音乐/音效/图片/配音/数字人）→ /reverse-any-video      │
│ → /style-sampling（5 种已验证系列风格）→ 按需 /figma、/slideshow、   │
│   /remotion-to-hyperframes                                        │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 组合层（index.html：视频就是一个 HTML 文件）                        │
│ <div data-composition-id data-start data-width data-height>      │
│ 视频/标题/音频各占一条 track（data-track-index），时间由 data 属性定； │
│ 动画用 GSAP / CSS / Lottie / Three.js / Anime.js / WAAPI，         │
│ 全部是可定位（seekable）的——能跳到任意一帧                         │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 渲染层（@hyperframes/engine + @hyperframes/producer）             │
│ 无头 Chrome（Puppeteer）逐帧 seek 页面 → 逐帧截图 → FFmpeg 编码     │
│ + 混音；同一份输入 → 同一帧 → 同一个 MP4（确定性渲染，可进 CI）        │
│ 本地渲染 / Docker / 云端渲染 / AWS Lambda 分布式渲染                │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 交付层（CLI / Studio / 分享）                                     │
│ npx hyperframes preview（浏览器实时预览）→ render 出 MP4 →         │
│ share 生成可审阅链接；Studio 浏览器版/桌面版可直接点着改              │
└──────────────────────────────────────────────────────────────┘
```

- **三层：** 第一层是"Skill 层"（9 个 skill：制作循环、CLI 操作、组件库、媒体、翻拍、风格）；第二层是"组合层"（HTML + data 属性 + 可定位动画，无 React、无打包步骤）；第三层是"渲染层"（无头 Chrome 逐帧 seek + FFmpeg 编码混音，确定性输出）。
- **包结构（packages/，README 原文）：** `hyperframes`（CLI：创建、预览、lint、渲染）、`@hyperframes/core`（类型、解析器、生成器、linter、运行时、帧适配器）、`@hyperframes/engine`（基于 Puppeteer + FFmpeg 的可定位页面到视频捕获引擎）、`@hyperframes/producer`（捕获、编码、混音的完整渲染管线）、`@hyperframes/studio`（浏览器端组合编辑器 UI）、`@hyperframes/player`（可嵌入的 `<hyperframes-player>` Web Component）、`@hyperframes/shader-transitions`（WebGL shader 转场）、`@hyperframes/aws-lambda`（AWS Lambda SDK 与部署面）。
- **技术栈（README 自述）：** HTML + CSS + JavaScript + data 属性；动画适配器：GSAP、CSS、Lottie、Three.js、Anime.js、WAAPI 或自定义运行时；渲染：无头 Chrome（Puppeteer）+ FFmpeg；要求 Node.js 22.19+ 与 FFmpeg；约 450 个 Catalog 组件；Git LFS 存约 240 MB 的回归测试基线 MP4。
- **与 Remotion 的区别（README 原文对照表）：** Remotion 下注 React 组件，HyperFrames 下注人人都会写、agent 也会写的纯 HTML；Remotion 要打包器，HyperFrames 不用构建步骤；Remotion 是 source-available 的 Remotion License，HyperFrames 是 Apache 2.0。
- **信任边界：** Studio 免费档新账号一次送 20,000 credits，Pro（$25/月）加顶级视频/图像/语音/音乐模型与每月 25,000 credits；开源渲染引擎本身无按次费用；ChatGPT / Claude / Grok 内直接做视频仍是 beta。

## 安装 / 使用方式

```bash
# 1. 给 coding agent 装 skill（一行命令，推荐）
npx skills add heygen-com/hyperframes     # 选 "Core Skills"
# 无交互（脚本/CI）：
npx hyperframes skills update

# 插件市场方式（Claude Code / Codex）
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes

# 2. 直接对 agent 说人话
#    例："Using /hyperframes, create a 10-second product intro
#         with a fade-in title, a background video, and subtle
#         background music."

# 3. 手动用 CLI（不走 agent）
npx hyperframes init my-video
cd my-video
npx hyperframes preview      # 浏览器实时预览
npx hyperframes render       # 渲染出 MP4

# 4. 加现成组件
npx hyperframes add flash-through-white   # shader 转场
npx hyperframes add data-chart            # 动态图表
```

- **前置要求：** Node.js 22.19+ 与 FFmpeg；云端渲染用 `hyperframes cloud render`，或自建 AWS Lambda。
- **使用步骤：** 装 skill → 对 agent 说人话提需求（主题、时长、风格、素材）→ agent 按制作循环走：定计划 → 写合规 HTML → 接可定位动画 → 加媒体 → lint → 预览 → 渲染 → 需要改只改那一处，再渲染一次，结果完全一致。
- **注意：** `skills add` 解析的是 skills.sh 注册表，可能比 main 分支滞后几小时；`npx hyperframes skills update` 按 CLI 版本对应的 release tag 装 skill，两边版本一致。免安装用法：直接打开 hyperframes.studio，浏览器里描述视频或丢入素材即可（需免费 HeyGen 账号）。

## 源码与相关链接

- 源码仓库：https://github.com/heygen-com/hyperframes
- 作者：heygen-com（HeyGen 官方）
- 出品方：HeyGen
- 许可证：Apache 2.0
- 实测参考：GitHub 仓库页 https://github.com/heygen-com/hyperframes（2026-12-11 00:56 UTC：98,389 stars、9,425 forks、226 watchers；建仓 2026-03-10T01:51:06Z；8,974 commits；当前 commit f1ae6179f7114d9425a4400edb5e70f53106e2bd；721 个 release、751 个 tag）；近 7 天热度：selan-ai 每日榜（2026-12-10 更新）本周涨星 +3,167、全站 skill 第一，本月涨 +16,251；状态：持续维护（本周 415 次提交、38 位贡献者、17 个 release）

## 抖音文案

- 标题：写 HTML 就能剪视频？这 skill 涨疯了
- 正文：HyperFrames 是 HeyGen 开源的 AI 视频编辑器：视频就是 HTML 文件，agent 写代码、浏览器逐帧渲染，同一份输入次次出同一支片子。本周涨了 3,167 星，skill 榜第一。源码在 heygen-com/hyperframes。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #视频剪辑
- 发布由用户手动操作。

## YouTube 文案

- Title: Write HTML, Get an MP4 — The AI Video Editor
- Description: HyperFrames is HeyGen's open-source AI video editor: a video is just an HTML file, and your agent writes it, previews it, and renders a deterministic MP4. 98,389 stars, #1 trending skill this week (+3,167). Source: heygen-com/hyperframes.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #VideoEditing
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2131199781473230890)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-11 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-11）实测，星数会持续增长，请以仓库页面实时数据为准。*
