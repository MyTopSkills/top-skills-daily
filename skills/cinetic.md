# 第 61 期 · Cinetic（2026-12-23）

**源码仓库：** https://github.com/Leonxlnx/cinetic
**分类：** 设计与 UI
**推荐日期：** 2026-12-23

**一句话定位：** 给 coding agent 一份简报，它给你一支电影感发布片——Cinetic v3 是动效设计 skill，agent 写脚本、做动画、卡音乐、验成片，最后交付影片和能改的源码。


**出品方：** Leonxlnx（Leon Lin，第 57 期 Taste Skill 同一作者）
**许可证：** MIT

## 为什么选它

- **热得发烫：** GitHub API 实测（2026-12-23）：**10,443 stars**、645 forks。Rising agent skills 榜（2026-12-22 22:00 UTC 实读）24 小时 **+1,657 星、排第 1**，一周 **+6,883 星**；upstar 本周 agent skills 榜排第 4。仓库 2026-09-28 创建，热度是这周 v3 发布后冲起来的。
- **新版本：** v3.0.0 于 2026-12-16 发布（GitHub Releases 实查），新增 Cinetic Studio：不再只是 Remotion 动效套件，而是完整的「简报 → 脚本 → 动画 → 配乐 → 验收」工作流。README 顶部那支 60 秒 1080p60 发布片就是用 Studio 自己做的。
- **交付物不一样：** README 原话「You get the film **and the code to change it**」——不是黑盒生成视频，改一个词、换个颜色，改源码重渲染就行。

## 详细功能描述

Cinetic v3 是给 coding agent 的动效设计 skill（Studio）。你给一份发布、功能演示、产品更新或讲解的简报，它帮 agent 完成整条流水线：

- **先排练再拍：** 发布片方向指南 + 带时间轴的脚本排练（timed script rehearsal），文字先「演」一遍再做画面。
- **字型与动效：** 实测基线、描边与间距的 lettering/motion 规范，镜头切换时什么该动、什么该留住有章法。
- **八种合成特效：** 带可运行示例、遮罩与时序说明，一个镜头变另一个镜头有现成手法。
- **本地听音室：** 给画面配乐时在本地比电平、切音轨、单独检查音效，卡点不用靠猜。
- **节奏审查与验收：** pace review 找出拖沓的几秒、并排对比两个版本、导出后检查成片文件。
- **可改的真实案例：** 仓库 examples/jump 里改一行 `ink = "Cobalt"` 为 `"Coral"`，在 00:46 就能看到那个词跳起来溅开墨迹；examples/launch 有剪辑地图可逐帧看转场；examples/loop 是 4 秒无缝循环。
- **默认规格：** 横屏 1920×1080、60fps，尺寸和时长可在简报里指定；可从零开始，也可给参考片让它研究时序与运动（做原创画面）。

## 典型应用场景

1. **产品发布片：** 给简报 + 素材，agent 出 20–60 秒发布/功能演示片，带音乐、音效、署名和可编辑源码。
2. **功能更新短片：** 用品牌已有的视觉元素（如宣传册里的河流）讲清新功能，画面和品牌一致。
3. **无声讲解：** README 示例——解释为什么不是每个月都有日食，要求关掉声音也看得懂。
4. **改片不求人：** 上线前改一句话、换个配色，改源码单帧验证再重渲染，不用重新生成整支。
5. **循环动效：** 给落地页/社媒做 4 秒无缝 loop，examples/loop 就是模板。

## 架构说明

README 无架构图，按仓库结构与原文：

```
简报（发布/演示/讲解）
  → Studio 方向指南（launch / lettering / effects 参考）
  → 带时间轴的脚本排练
  → 本地渲染工具（Python 3.10+ / FFmpeg；可选 numpy/scipy/skia 等）
  → 听音室配乐卡点 → 节奏审查 → 导出检查
  → 成片 + 可编辑源码
```

- **技能包：** `skills/cinetic-studio/`（SKILL.md + references 方向指南 + scripts 本地工具 + assets），可独立安装；Codex / Claude Code 插件版还包含 Cinetic 2 的 Remotion 套件，老项目可继续用。
- **渲染：** 方向指南与渲染器解耦（可用自己的渲染器）；自带本地工具用 Python 3.10+ 与带 libx264 的 FFmpeg，完整依赖 `numpy scipy skia-python uharfbuzz opencv-python-headless`。
- **自检：** `python evals/studio.py` 在隔离副本里测合成、字型、音频对比、编码与导出审查；`fx_preview.py` 渲染特效测试片与联系表，`tempo.py` 分析节奏。
- **注意：** MIT 许可 © 2026 Leonxlnx；Studio 声音目录链接的录音各有条款，用了要查许可并加署名；发布片及其第三方素材与技能包分开授权。

## 安装 / 使用方式

- 独立 skill：`npx skills add Leonxlnx/cinetic --skill cinetic-studio`；或把 `skills/cinetic-studio` 复制进 agent 的 skills 目录（文件夹名与内容保持完整）；v3 发布页也有 ZIP 与 `.skill` 文件，三选一。
- Codex 插件：`codex plugin marketplace add Leonxlnx/cinetic` 后 `codex plugin add cinetic@cinetic`。
- Claude Code 插件：在 Claude Code 内依次运行 `/plugin marketplace add Leonxlnx/cinetic`、`/plugin install cinetic@cinetic`。
- 本地渲染依赖：Python 3.10+、FFmpeg（libx264 + ffprobe）；完整工具集在影片项目的 Python 环境里 `python -m pip install numpy scipy skia-python uharfbuzz opencv-python-headless`。
- 用法：直接给 agent 简报，如 README 示例「Use $cinetic-studio to make a 20-second feature film for our translator… Deliver the movie with music, sound effects, credits and editable source.」

## 热度数据来源

- GitHub API 实测（2026-12-23）：Leonxlnx/cinetic 10,443 stars、645 forks、MIT，创建于 2026-09-28，最新推送 2026-12-19；v3.0.0 发布于 2026-12-16。
- Rising agent skills 榜（lehoangnnx.com，2026-12-22 22:00 UTC 实读）：24 小时 +1,657 星排第 1；一周 +6,883 星、10,346 星（榜单时点）。
- upstar 本周 agent skills 榜（2026-12-22 18:51 UTC）：第 4 名。
- GitHub README 实读（2026-12-23）：Studio 工作流、安装命令、examples/jump 改色案例、八种合成特效、本地渲染依赖与许可说明。

## 抖音文案
- 标题：给简报，它给你一支发布片
- 正文：Cinetic v3 是给 coding agent 的动效设计 skill：给一份简报，它写脚本、做动画、卡音乐、验成片，交付影片和能改的源码。12月16日发 v3，一周 +6,883 星、共 10,443 星。源码在 Leonxlnx/cinetic。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #动效设计
- 发布由用户手动操作。

## YouTube 文案
- Title: Brief In, Launch Film Out: +6,883 Stars in a Week
- Description: Cinetic v3 is a motion design skill for coding agents: give it a brief and it scripts, animates, scores and checks a launch film — then hands you the film and the code to change it. 10,443 stars, +6,883 in one week. Source: Leonxlnx/cinetic.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #MotionDesign

## 视频与发布

- X：https://x.com/ITopSkills/status/2135543164748411370
- 抖音：由作者手动发布
- YouTube：https://www.youtube.com/watch?v=oUrwL3G1aqo（视频文件不随仓库分发）

*本页内容来自 2026-12-23 的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-23）实测，星数会持续增长，请以仓库页面实时数据为准。第 61 期，2026-10-24 首期起连续 61 天。*
