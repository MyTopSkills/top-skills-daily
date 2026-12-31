# 第 69 期 · wet-pixels（2026-12-31）

**源码仓库：** https://github.com/DeadInternetStudios/wet-pixels
**分类：** 设计与 UI
**推荐日期：** 2026-12-31

**一句话定位：** 像素画会吃光的神器——给 Claude Code / Codex 装上，画、动画、导出精灵图，进 Godot 后同一批像素能吃实时 3D 光照、天气与昼夜，雨天地面还会反光。
**出品方：** Dead Internet Studios（作者自称 numbers）
**许可证：** MIT（当前 0.2.0 alpha.1，实验版）

## 为什么选它

- **极新+暴涨：** 2026-12-30T17:21:59Z 建仓，2026-12-31 08:56（Asia/Shanghai）仓库页实测 **1,933 星 / 192 fork**；Upstar 记 24 小时 +1,758 星、居 agent-skills 类第一（2026-12-30 23:52 UTC）。
- **品类新意：** 不是又一个生图工具，而是让 2D 像素与原图层保持关联、在引擎里当「智能对象」受光。
- **X 无相关讨论：** 本次检索未找到火热 X 原帖，视频用官方案例（Moon Gate 狐狸格挡、自带幽灵），如实记录。

## 详细功能描述

- Claude Code 输入 `/pixel 需求`、Codex 输入 `$pixel 需求`，Agent 调用同一套本地 Python 工具。
- 画像素画、做动画、导出精灵图（PNG + actor.json 帧数据，另有 WebP），不用 Godot 也能导出；可导入 ZIP / Aseprite 素材包，查脚滑、保原时序。
- 像素追踪：每个像素关联原图层，改色前能看哪些姿势受影响、只改重叠处。
- Godot 4.8 实时渲染：3D 光照、天气（雨/雪）、昼夜一键切换，湿地面反射灯光，叶子随枝摆动投移动影子；手部插槽让灯笼/剑/鱼竿全程不脱手。
- 针对痛点：风格/像素大小/调色板不一致、脚滑、动画抖动、轮廓闪烁、视差破裂、静态阴影、雨穿屋顶。

**诚实边界：** alpha 版，光照/天气/深度部分为实验功能。

## 典型应用场景

1. 独立游戏角色：画+走路循环+导出精灵图一条龙。
2. 昼夜/天气系统：同一场景切正午/午夜、雨雪，不用重画。
3. 旧素材翻新：导入 Aseprite 包查脚滑、统一调色板。
4. 氛围场景：霓虹洗衣店雨中倒影式画面（官方案例 Spin Cycle）。
5. 教学演示：点一个像素追到原图层。

## 架构说明

README 无架构图图片，文字流程（仓库实读）：

```
用户 /pixel 或 $pixel → Agent 按 skills/pixel 技能调用本地工具
→ pixel.py / Python 工具绘图、动画、追踪图层
→ 导出 PNG/JSON/WebP 精灵图（任意引擎）
→ 或进 Godot 4.8 舞台：实时光照/天气/昼夜渲染
```

## 安装 / 使用方式

- 把仓库链接发给 Agent，请它安装技能并跑健康检查；先试自带幽灵：`/pixel Show the ghost at 3×. Export its sprite sheet.`
- 手动：Python 3.10+、Pillow 10+，`python -m pip install .` 后 `pixel doctor`；实时光照需 Godot 4.8 stable。

## 热度数据来源

- GitHub 仓库页实测（2026-12-31 08:56 CST）：1,933 星、192 fork、MIT、创建于 2026-12-30，README 全文实读。
- Upstar 24 小时榜 +1,758 居首（2026-12-30 23:52 UTC）；X 未找到火热原帖。

## 抖音文案
- 标题：像素画，开始吃光了
- 正文：wet-pixels 是个像素画 AI Skill：给 Claude Code / Codex 装上就能画、做动画、导出精灵图，进 Godot 后光照天气昼夜实时变，雨天地面还会反光。昨天刚建仓，一天冲到 1,933 星。源码在 DeadInternetStudios/wet-pixels。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #像素画 #游戏开发

## YouTube 文案
- Title: Pixel Art That Catches Light — 1,933 Stars in a Day
- Description: wet-pixels is an agent skill for Claude Code and Codex that draws, animates and exports pixel art, then lights the same pixels in Godot with real-time 3D light, weather and day-night shifts. Launched yesterday, it already hit 1,933 stars. Source: DeadInternetStudios/wet-pixels.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #PixelArt #Godot

## 视频与发布

- X：https://x.com/ITopSkills/status/2138441748972286059
- YouTube：https://www.youtube.com/watch?v=tJTPqz1-yDM

*本页内容来自 2026-12-31 的每日推荐报告；星数为推荐当日实测。第 69 期，2026-10-24 首期起连续 69 天。*
