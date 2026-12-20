# 第 55 期 · Popost（2026-12-17）

**源码仓库：** https://github.com/PopostAI/popost
**分类：** 设计与 UI
**推荐日期：** 2026-12-17

**一句话定位：** 爆款链接，贴上就复刻——把 TikTok / 抖音 / 小红书 / X 等 14 个平台的爆款视频或图文链接贴给 agent，它拆钩子、结构、节奏，用你的产品和选题做一版新的，成品之外还交付可继续编辑的工程。

## 为什么选它

- **热到离谱：** GitHub 实测（2026-12-17）：**2,764 stars、274 forks**；FindPicked 2026-12-16 数据显示它 **7 天涨了 2,465 星**（当时总星 2,474），是该榜「相对涨幅」第 1 名。12-15 的对比文章记录它当时只有 385 星——两天从几百冲到两千七。
- **新：** 仓库建于 2026-11-19，不到一个月，已有 500 个提交；README 案例媒体 12-14 刚更新一轮。
- **正中创作者痛点：** 看到爆款想学结构，人工拆解 + 重做要几天；Popost 把「链接 → 分析 → 复刻 → 可编辑工程」做成一个 skill，装进 Codex / Claude Code 等 20+ agent 就能用。

## 详细功能描述

Popost 解决的问题是：爆款的钩子、镜头顺序、节奏值得学，但照着重做一遍太费时，做完还改不动。它把这件事变成贴链接：**贴参考链接 + 说你的内容 → agent 分析参考 → 生成你的版本 → 交付成品 + 可编辑工程**。

仓库里有什么：

- **视频复刻：** 动态图形、讲解、带货、产品宣传、品牌短片、动画、AI 主播等爆款形式都能复刻，保留参考的观感、结构、节奏和动效，换成你的角色/产品/选题。
- **图文轮播复刻：** Instagram / TikTok Shop / 小红书等图文帖一键复刻，文案、图片、版式都可继续改；还能把参考链接存进「My Inspirations」灵感库。
- **Post to code（核心机制）：** 每条帖子由可编辑元素/HTML 组成——图文在画布编辑器里改文案、换图、调字体颜色、重排页面；视频在 Studio 里看代码、改元素/文字/字幕/时间轴，还能导出剪映 / CapCut 草稿继续剪。改一句话不用整条重新生成。
- **200+ 模板：** 199 个图文配方 + 通用版式模板，没有参考链接时从模板起步（TikTok 带货、Instagram 轮播、编辑排版、极简风等）。
- **20+ agent 通吃：** Codex、Claude Code、DSH、WorkBuddy、Gemini CLI、Cursor、OpenCode、Qwen Code、Kimi Code、Copilot CLI、Kiro、Trae、Qoder、Antigravity、Hermes 等；安装器自动识别本机 agent，识别不到就装进共享的 `~/.agents/skills`。
- **费用边界：** Popost 本身免费、本地可跑；生图/生视频/TTS 模型与链接解析另收费——可用 Popost 托管模型、自带 API Key（BYOK）或宿主 agent 的模型。本地编辑导出可不依赖账号，托管解析/模型/云同步需连账号。

## 典型应用场景

1. **品牌广告复刻：** README 真实案例——源 X 帖 2,449,633 观看的 CeraVe 沙虫管理员广告，复刻成 Colgate 龙牙医版（45.13 秒）。
2. **知识讲解：** 抖音人物传记爆款（源帖 172,298 赞）换主角成李白，叙事逻辑、中文配音字幕、时长全对齐；这类动态设计可不用视频模型、制作成本 0 美元（README 示例 1）。
3. **带货短视频：** TikTok 咖啡馆反应视频（源帖 13,943,561 观看）保留动作与剪辑节奏，换人物复刻。
4. **图文轮播：** 情感钩子 → 产品揭晓的两页帖（源帖 1,929,266 观看）改写成手链故事；六页讲清一辆滑板车的结构帖换成 Segway MAX G3。
5. **AI 主播：** 60 秒抖音原片复刻 20 秒、换主播性别、保留开场钩子（需视频模型，README 示例 2）。

## 架构说明

README 没有独立架构图图片；下面按仓库原文与目录结构讲清它。

```
参考链接（14 平台）/ 本地素材 / 200+ 模板
        │  贴给 agent + 一句 brief（你的产品/选题/素材）
        ▼
┌──────────────────────────────────────────────────────────────┐
│ 技能层（skills/popost + popost CLI）                           │
│ 分析参考的钩子 / 结构 / 节奏 / 版式 → 按你的内容复刻            │
│ 20+ agent 共用同一 skill；安装器自动识别本机 agent             │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 生成层（模型可插拔）                                           │
│ 生图 / 生视频 / TTS：Popost 托管模型 / BYOK / 宿主 agent 模型  │
│ 视频引擎在仓库内；需 FFmpeg + Chrome/Chromium                  │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 交付层（Post to code）                                         │
│ 成品 MP4 / 图片 + 可编辑工程：图文画布编辑器、视频 Studio       │
│ 改文字/图层/字幕/时间轴不用重生成；可导出剪映 / CapCut 草稿    │
└──────────────────────────────────────────────────────────────┘
```

- **核心机制：** 不是「生成一条像的视频就完事」，而是把帖子做成可编辑的代码/元素——复刻拿到的是工程，后续改字、换图、调时间轴都像改文档。
- **注意边界：** 烧进像素的细节（人脸、包装印刷字）改不了，要换素材或重新生成；参考素材的权利责任在使用者；许可证为 Apache 2.0 + 附加条款——自用、内部商用、给客户的付费工作可以，对外提供 SaaS/托管服务或转售软件需 CLIPCAT AI LTD 书面许可，产出归用户。

## 安装 / 使用方式

```bash
npm install -g popost && popost install
```

- 要求 Node.js `^20.19.0 || >=22.12.0`；做视频还需 FFmpeg 与 Chrome/Chromium，agent 会先检查环境。标准 npm 安装会后台自动更新（`POPOST_NO_AUTO_UPDATE=1` 可关）。
- 装完贴参考 + 一句 brief（README 示例）：「Reference video: <链接> Use Popost to remake this viral video, following its style, structure, and hook. My content: <你的想法>」。
- 没有参考链接时从 200+ 模板起步；产品复刻记得附产品图；本地视频/图片/截图也能当参考。

## 热度数据来源

- GitHub 仓库实测（2026-12-17）：2,764 stars、274 forks、500 commits、建仓 2026-11-19、许可证 Other (NOASSERTION)（README 明示为 Popost License，Apache 2.0 + 附加条款）。
- FindPicked 技能目录（数据更新 2026-12-16）：Popost 7 天 +2,465 星、总 2,474 星，相对涨幅榜第 1。
- guancyxx.cn Popost vs Hypit 对比（2026-12-15 读仓库）：当时 385 stars / 49 forks——两天涨到 2,764 星。

## 抖音文案
- 标题：爆款链接，贴上就复刻
- 正文：Popost 把爆款复刻装进 20+ agent：贴抖音 / 小红书 / X 等 14 个平台的链接，它拆钩子、结构、节奏，用你的内容做一版，成品 + 可编辑工程一起交付，还能导出剪映。7 天涨 2,465 星，现 2,764 星。源码在 PopostAI/popost。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #短视频
- 发布由用户手动操作。

## YouTube 文案
- Title: Paste a Link, Remake the Hit
- Description: Popost by PopostAI remakes viral videos and image posts inside 20+ agents: paste a TikTok, X, YouTube or Douyin link, it breaks down the hook, structure and pacing, rebuilds it with your content, and delivers finished media plus an editable project (CapCut export included). +2,465 stars in 7 days, 2,764 stars. Source: PopostAI/popost.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #VideoEditing
- 发布由用户手动操作。

## 视频与发布

- X：https://x.com/ITopSkills/status/2134458274695217552
- 抖音：由作者手动发布（视频文件不随仓库分发）
- YouTube：https://www.youtube.com/watch?v=Y1q5BjbCYBA

*本页内容来自 2026-12-17 的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-17）实测，星数会持续增长，请以仓库页面实时数据为准。*
