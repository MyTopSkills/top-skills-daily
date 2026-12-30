# 第 66 期 · Agent Sprite Forge（2026-12-28）

**源码仓库：** https://github.com/0x0funky/agent-sprite-forge
**分类：** 其他
**推荐日期：** 2026-12-28

**一句话定位：** 一句话让 AI 做出能直接玩的二维游戏——你拍板一张角色定妆图，它包下全套动作、地图、甚至完整游戏的 AI Skill 神器，12 月 24 日发 v1.0，单日涨 770 星冲上 GitHub Trending 第 2，总星数 8,998。

**源码仓库：** https://github.com/0x0funky/agent-sprite-forge
**出品方：** 0x0funky（个人开源项目）
**分类：** 其他
**许可证：** MIT（只覆盖仓库代码与文档，生成图片/视频受模型服务商条款约束）

## 为什么选它

- **经典但近期重大更新 + 热：** GitHub 仓库页实测（2026-12-28）：**8,998 stars**、823 forks，创建于 2026-04-23；2026-12-24 发布 v1.0「从一个主角到能玩的游戏」，12-27 单日 +770 星、GitHub Trending 全语言榜第 2（git-trending-rank 2026-12-27 记录，当时 8,647 星）。
- **从零件到成品：** 以前只做角色动作和地图零件，v1.0 能组装出三种浏览器里直接玩的完整游戏：HD-2D Boss 战、带真实纵深的横版关卡、俯视活地图，各是一个 HTML 文件（约 14–21 MB）。
- **官方案例真实可查：** 狐狸剑客大战石灯笼巨人（手臂打断后改喷蓝火）、雨夜港口横版（雨衣少年打青蛙与灯笼鬼）、画家活地图（草随风弯、给主角让路）；README 明说帧来自真实运行、不是摆拍。
- **X 有讨论：** 作者 12-24 在 X 发 v1.0 帖（约 2.4 万浏览、448 收藏，stringers.io 2026-12-26 记录）；本期视频用官方案例数据，未嵌入 X 录屏，如实记录。

## 详细功能描述

给 agent 一句话，它把 2D 游戏美术全套做完：

- **一图全套动作：** 你批准一张角色定妆图，待机、走、跑、攻击、跳、受伤逐个生成，每动作一条图生视频片段再加工成帧。
- **一句话设计动作：** 说清发生什么，图像模型设计关键帧与中间帧，不用视频、不用骨骼。
- **会转、受光、会碎的物件：** 一张画变 32 个侧面 + 一堆碎片。
- **八方向小人：** 俯视地图用的站立/行走八方向。
- **活地图与能玩的游戏：** HD-2D Boss 战、横版纵深关卡、风吹草动的活地图，各一个 HTML 文件；地图带碰撞，可导出 Tiled、Godot 4、LDtk。
- **真像素：** 把 AI 图读回像素网格，一格一色（作者自测：同一头像原图 75,873 色，处理后 48 色）。
- **诚实边界：** 代码免费但生成要花已有订阅额度；三种完整游戏只在一台 Windows 电脑的 Chrome/Edge 试过，手机/Safari/Firefox/macOS/Linux 未测；输出是网页，不是 Godot/Unity 工程；手和脸要自己看，工具判断不了。

核心机制：你说要什么 → 已有的 AI 画图、你批准第一张 → 确定性 Python 工具测量修补（抠背景、像素网格、尺寸、颜色、时序、脚底防滑，只重画坏的那张）→ 导出引擎文件（PNG 帧/图集、Aseprite、Godot 4、WebM/MP4、Tiled/LDtk、单个 HTML 游戏页）。

支持 Claude Code（插件，本身不能画图需配一个）、Codex、Grok、Antigravity；一个 AI 订阅够用，不用 API key。官方同题对比（飞踢+跑）：Codex 独自 6 图 13 分钟、Grok 3 片段 22 分钟、Claude+Codex+Grok（官方推荐）13 图 2 片段 65 分钟（各跑一次，非排名）。

## 典型应用场景

1. **不会画画做独立游戏：** 一句话出主角全套动作，直接进 Godot/Aseprite。
2. **游戏原型验证：** 先组装一个能玩的 HTML Boss 战/关卡，试手感再决定投入。
3. **俯视 RPG 地图：** 活地图 + 八方向小人 + 碰撞导出 Tiled/LDtk。
4. **像素风素材生产：** 把 AI 图收成真像素网格，颜色数可控、风格统一。
5. **可破坏场景物件：** 摊车、水井等会转、受光、能打碎的道具一句话生成。

## 架构说明

README 无单独架构图文件，文字版流程（仓库实读）：

```
你说要什么 → AI 画定妆图（你批准）→ 图生视频/关键帧设计动作
→ Python 工具：抠图 · 对齐 · 选循环 · 变速 · 修坏帧 · 打包
→ PNG/Aseprite/Godot 4/WebM/MP4 · Tiled/LDtk 地图 · 单 HTML 游戏
```

仓库结构（GitHub 实读）：

```
skills/          技能包（generate2dsprite / video2dsprite / generate2dmap 等）
.claude-plugin/  Claude Code 插件清单
src/ tools/      确定性 Python 加工工具与安装脚本
docs/            各能力说明页
tests/           测试
```

## 安装 / 使用方式

- Claude Code：`claude plugin marketplace add 0x0funky/agent-sprite-forge --sparse .claude-plugin skills` → `claude plugin install agent-sprite-forge@agent-sprite-forge`，再装 `numpy>=1.26 Pillow>=10.1 scipy>=1.11`。
- Codex / Grok / Antigravity：`git clone https://github.com/0x0funky/agent-sprite-forge.git` → `pip install -r requirements.txt` → `python tools/install_skills.py --apply --host codex`（Grok 用 grok、Antigravity 用 agents）。
- 然后新开会话直接说：「用 $generate2dsprite 做一个主角定妆图，给我三版；我批准后用 $video2dsprite 做成待机、跑、攻击、受伤，导出 Godot。」
- 附加条件：片段需 ffmpeg 5.1+；HD-2D 战与横版需免费 Blender 4.2+。

## 热度数据来源

- GitHub 仓库页实测（2026-12-28）：0x0funky/agent-sprite-forge 8,998 stars、823 forks、MIT，创建于 2026-04-23，README 全文实读。
- 涨势：git-trending-rank 2026-12-27 记录 Trending 第 2、单日 +770 星（当时 8,647 星）；v1.0 于 2026-12-24 发布（GitHub release 页）。
- X 讨论：作者 v1.0 帖约 2.4 万浏览、448 收藏（stringers.io 2026-12-26 记录）；本期未嵌入 X 录屏，用官方案例。

## 抖音文案
- 标题：不会画画，也能做游戏了
- 正文：Agent Sprite Forge 是个一句话做二维游戏的 AI Skill：你拍板一张角色定妆图，待机走跑攻跳全套动作、地图、甚至浏览器里能玩的完整游戏它全包。12 月 24 日发 v1.0，单日涨 770 星，总星数 8,998。源码在 0x0funky/agent-sprite-forge。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #游戏开发
- 发布由用户手动操作。

## YouTube 文案
- Title: One Prompt to a Playable 2D Game — 770 Stars in a Day
- Description: Agent Sprite Forge turns one approved character still into a full animated sprite set, living maps, and whole browser games in a single HTML file. Version 1.0 landed Dec 24, gained 770 stars in a day, and hit #2 on GitHub Trending at 8,998 stars. Source: 0x0funky/agent-sprite-forge.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #GameDev

## 视频与发布

- X：https://x.com/ITopSkills/status/2137357124485148803
- 抖音：由作者手动发布
- YouTube：https://www.youtube.com/watch?v=zRwIHascWPg（英文版视频文件不随仓库分发）

*本页内容来自 2026-12-28 的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-28）实测，星数会持续增长，请以仓库页面实时数据为准。第 66 期，2026-10-24 首期起连续 66 天。*
