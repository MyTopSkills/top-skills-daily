# 第 53 期 · explainer-video（2026-12-15）

**源码仓库：** https://github.com/doorlessai/explainer-video
**分类：** 设计与 UI
**推荐日期：** 2026-12-15

**一句话定位：** 132 种爆款风格，一句话出片——把 Vox、Kurzgesagt、Fern、3Blue1Brown 等 100+ 个爆款 YouTube 讲解频道的视觉风格用纯代码复刻成模板，本地渲染出带配音字幕的 1080p 成片，API 费 0 美元。

## 为什么选它


- **新 + 热：** 仓库建于 **2026-12-06**，才 9 天；GitHub 实测（2026-12-15）：**703 stars、101 forks**。trendoday「近 30 天新 Claude Skills」榜（截至 2026-12-14 23:32 UTC）把它列为**第 4 名**（榜上 645 星，一夜又涨到 703）。
- **打法不一样：** 不用 AI 视频模型抽卡，而是 **132 个确定性模板**（Three.js / WebGL / Canvas）——文字、数字、图表都是代码画的，不乱码、不瞎编，改一个词不用整条重抽。
- **真免费：** 本地无头 Chromium 渲染 + FFmpeg 混音 + 免费 edge-tts 配音，README 明说 **$0 第三方图片/视频 API 账单**，MIT 开源，成片可商用（YouTube YPP / TikTok 仍看频道整体原创度）。

## 详细功能描述

explainer-video 解决的问题是：想做 Vox / Kurzgesagt 那种讲解视频，AI 视频模型（Sora / Runway / Kling）文字乱码、数字瞎编，一条 5–30 美元还得反复抽卡；自己用 Remotion / Manim 从零搭场景又要几小时。它把这件事变成三步：**一句话描述 → 从 100+ 爆款频道风格里挑一个 → 出 1080p 成片（配音 + 字幕 + 音效）**。

仓库里有什么：

- **132 个模板、8 个合集：** 100+ 复刻爆款讲解频道（Vox 12.7M、Kurzgesagt 25.9M、TED-Ed 21M、3Blue1Brown 8.83M、Fern 5.77M 等，README 逐个标注灵感频道与订阅量），另有 32 个给 SaaS 3D 发布、CLI 演示和 Shorts；每个模板原生支持 16:9 与 9:16 重构图。
- **八大合集：** 产品与发布（10）、爆款 Shorts 与钩子（11）、AI 与开发工作流（18）、地图与历史（见 README）、3D 世界与科学（33）、思维与读书随笔（9）、电影与视觉工艺（6）等，官网可逐个在线预览、点开拿提示词。
- **本地渲染管线：** 无头 Chromium 跑 Three.js / WebGL / Canvas / CSS3，FFmpeg 混音，程序化 Foley 音效，edge-tts 神经配音；自带 `readcheck` 重叠 QA，自动抓文字压字。
- **仓库一键变发布片：** `npx github:doorlessai/explainer-video vercel/ai` 把任意公开 GitHub 仓库做成 1080p 钛金属 MacBook 或 Commit Skyline 发布视频，可加 `--style skyline --aspect both --voice`。
- **四家 agent 通吃：** Claude Code、Codex、Google Antigravity、Cursor 都能装，不需要付费图片/视频 API key，也不需要 Three.js 经验（FAQ 原文）。

## 典型应用场景

1. **科普讲解：** Kurzgesagt 风扁平宇宙、3Blue1Brown 风神经网络矩阵，数字和公式都是代码画的、不会错。
2. **财经/地理故事：** Vox 风编辑部半调地图、Johnny Harris 风 3D 地球，讲城市、边境、财富规模。
3. **产品发布：** 3D MacBook 打开就是你的产品页，SaaS 定价、里程碑、Before/After 一套齐。
4. **开源项目宣传：** 一行 npx 把仓库变发布片，横竖双版 + 配音。
5. **竖屏 Shorts：** 5 秒脑筋急转弯、成本小票、30 天实验记分牌等钩子模板，9:16 原生。

## 架构说明

README 里没有独立架构图（以 132 个风格卡片墙 + 三步流程呈现）；下面按仓库原文讲清它。

```
一句话描述你要的片子（风格 + 内容 + 时长）
        │  从 132 个模板里挑风格
        ▼
┌──────────────────────────────────────────────────────────────┐
│ 风格层（styles/，132 个模板 / 8 个合集）                        │
│ 100+ 爆款频道风格复刻（Vox / Kurzgesagt / Fern / 3Blue1Brown） │
│ + 32 个 SaaS 发布 / CLI / Shorts；16:9 与 9:16 原生重构图     │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 技能层（skills/explainer-video，SKILL.md）                     │
│ Claude Code / Codex / Antigravity / Cursor 共用同一技能        │
│ core/ 渲染核心 + docs/ 文档 + MCP 配置                          │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 渲染层（本地，$0 API 费）                                       │
│ 无头 Chromium：Three.js / WebGL / Canvas / CSS3 确定性逐帧     │
│ readcheck 重叠 QA → FFmpeg 混音 + 程序化 Foley + edge-tts 配音 │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
              1080p MP4（配音 + 字幕 + 音效，-14 LUFS）
```

- **核心机制：** 把「风格」做成可复用的代码模板，而不是让视频模型每次重新想象——同一输入次次同画面，改词只改词。文字与数据准确性来自程序化排版，这是它对 AI 视频模型的根本优势。
- **注意边界：** 风格是「受启发复刻」，成片商用没问题，但别冒充原频道；YPP / 创作者奖励最终看频道整体原创解说。

## 安装 / 使用方式

```bash
# 方法一：把这句发给你的 coding agent
# Help me install https://github.com/doorlessai/explainer-video — clone it,
# run npm install, connect skills/explainer-video, and read SKILL.md.

# 方法二：手动
git clone https://github.com/doorlessai/explainer-video.git
cd explainer-video && npm install
ln -s "$PWD/skills/explainer-video" ~/.claude/skills/explainer-video   # Claude Code
ln -s "$PWD/skills/explainer-video" ~/.codex/skills/explainer-video    # Codex / Cursor
# Antigravity: agy plugin install .

# 方法三：不装技能，仓库直接变发布片
npx github:doorlessai/explainer-video vercel/ai
npx github:doorlessai/explainer-video . --style skyline --aspect both --voice
```

- **试一句（README 示例）：**「用 explainer-video 做一条 25 秒 16:9 的片子，wealth-scale-skyscraper 风格，对比 100 万和 10 亿美元的物理高度，带旁白、字幕、Foley，-14 LUFS 1080p 输出。」

## 源码与相关链接

- 源码仓库：https://github.com/doorlessai/explainer-video
- 出品方：doorlessai
- 许可证：MIT
- 实测参考：GitHub 仓库（2026-12-15 实测：703 stars、101 forks、37 commits；建仓 2026-12-06）；trendoday 近 30 天新 Claude Skills 榜第 4（截至 2026-12-14 23:32 UTC）

## 抖音文案
- 标题：132种爆款风格，一句话出片
- 正文：explainer-video 把 Vox、Kurzgesagt 等 100+ 个爆款讲解频道的风格用纯代码复刻成 132 个模板，一句话选风格，本地渲染 1080p 成片，配音字幕音效全齐，API 费 0 美元。9 天 703 星。源码在 doorlessai/explainer-video。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #视频制作
- 发布由用户手动操作。

## YouTube 文案
- Title: 132 Viral Styles, One Prompt
- Description: explainer-video by doorlessai recreates the visual styles of 100+ viral YouTube explainer channels (Vox, Kurzgesagt, Fern, 3Blue1Brown) in pure Three.js and Canvas code: 132 templates, local 1080p renders with voice, captions and sound, $0 API bills. 703 stars in 9 days. Source: doorlessai/explainer-video.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #VideoTools
- 发布由用户手动操作。

## 视频与发布

- X：[查看帖子](https://x.com/ITopSkills/status/2132646009062953416)（@ITopSkills，含 54 秒英文视频）
- 抖音 / YouTube：由作者手动发布（视频文件不随仓库分发）

*本页内容来自 2026-12-15 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-15）实测，星数会持续增长，请以仓库页面实时数据为准。*
