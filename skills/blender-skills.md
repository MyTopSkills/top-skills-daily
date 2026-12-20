# 第 54 期 · blender-skills（2026-12-16）

**源码仓库：** https://github.com/arjun988/blender-skills
**分类：** 设计与 UI
**推荐日期：** 2026-12-16

**一句话定位：** 95 个技能，指挥 Blender——把 Cursor / Claude Code / Kiro / Codex 变成一支资深技术美术团队：一句话派活，blender-director 自动拆任务、调专家技能，经 Blender MCP 直接在 Blender 里建模、绑骨、打光、导出到游戏引擎。

## 为什么选它


- **热：** GitHub 实测（2026-12-16）：**8,131 stars、681 forks**；2026-12-15 的 GitHub Trending 盘点（startupcorners）把它列为当天最大的技能包涨幅之一，**单日 +328 星**。
- **新动作：** 2026-12-10 刚合并 **meshy-3d** 技能（Meshy 生成/重贴图后导入 Blender），技能数来到 **95 个 + 175+ 参考文件**，版本 v1.3.0；仓库建于 2026-07-05。
- **不是教程机器人：** README 原话——把 agent 变成「Senior Technical Art team — not a tutorial bot」：每个技能先规划完整管线、经 MCP 直接执行、按生产标准（命名规范、面数预算、游戏可用输出）交付，导出前有优化与清单把关。

## 详细功能描述

blender-skills 解决的问题是：Blender 菜单几百个、新手劝退，教程看懂了手还是不会；从建模到导出引擎的流程又长又碎。它把这件事变成派活：**一句话说需求 → blender-director 分析并路由 → 一串专家技能接力 → 在 Blender 里直接执行出成品**。

仓库里有什么：

- **95 个技能、十来个大类：** 编排（blender-director）；建模（hard-surface、prop/vehicle/environment/vegetation/character/creature-artist、meshy-3d）；制作（sculpting、retopology、uv-workflow、materials、texture-workflow、hair-groom、cloth-sim、lookdev）；技术（geometry-nodes、lighting、camera-cinematography、rendering、compositing、animation、rigging、vfx-fx、physics-sim）；管线（procedural-modeling、scene-assembly、asset-optimization、lod-pipeline、collision-proxy、export-pipeline、unity/unreal/godot-export、qa-review、archviz）；再加核心/扩展风格（lowpoly、anime、voxel、isometric、chibi、noir、retro-8bit 等）、恐怖包、世界/氛围、游戏类型方向。
- **编排执行：** blender-director 按需求自动串技能链。例如 README 示例：做一把游戏用科幻步枪（3k tris、写实 PBR、给 Unreal）→ hard-surface → uv-workflow → materials → asset-optimization → export-pipeline。
- **参考图匹配：** 附一张照片或概念图，agent 先分析、相机匹配、几何分层、材质、灯光，再截图对比循环修正，直到对上参考。
- **Blender MCP 直连：** 每个技能都经 MCP 在运行中的 Blender 里直接执行——不讲 UI 步骤、不让你手动点。配置：装 uv + BlenderMCP 插件，Blender 侧边栏连接，重启 agent 即可（Cursor 带 .cursor/mcp.json，Claude Code 用 .mcp.json）。
- **四家 agent 通吃：** Cursor、Claude Code、Kiro、Codex 同一技能包；官网 blender-skills.vercel.app 有完整文档与技能指南。注意：Anthropic 市场上架审核中，目前从 GitHub 直接装；meshy-3d 生成要 Meshy API 额度。

## 典型应用场景

1. **游戏道具：** 3k 面科幻步枪，写实 PBR，优化后直接导 Unreal。
2. **环境套件：** 模块化恐怖走廊——窄、荧光灯闪烁、Silent Hill 味，horror-style + environment-artist + lighting 一条龙。
3. **角色管线：** 生物雕刻重拓扑（15k 面预算）→ UV → 贴图 → 绑骨 → 动画。
4. **参考图复刻：** 工业飞船概念图丢进去，先分析再建，截图对比循环改到像。
5. **多引擎导出：** 同一资产走 unity-export / unreal-export / godot-export，LOD 与碰撞代理一并处理。

## 架构说明

README 里有文字版架构（Blender MCP 连接图 + 管线示例），没有独立架构图图片；下面按仓库原文讲清它。

```
一句话需求（"做一把科幻步枪，3k 面，Unreal 用"）
        │  blender-director 分析并路由
        ▼
┌──────────────────────────────────────────────────────────────┐
│ 技能层（.claude/skills/，95 个技能 + 175+ 参考文件）            │
│ 建模 / 制作 / 技术 / 管线 / 风格 / 世界 / 类型方向              │
│ 每个技能：先规划管线 → MCP 执行 → 按生产标准验证              │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 执行层（Blender MCP）                                          │
│ Blender（运行中）← BlenderMCP 插件 ← Cursor / Claude Code /    │
│ Kiro / Codex；参考图匹配带截图对比循环                         │
└──────────────────────┬───────────────────────────────────────┘
                       ▼
┌──────────────────────────────────────────────────────────────┐
│ 交付层（管线技能）                                             │
│ asset-optimization + 清单把关 → export-pipeline               │
│ Unity / Unreal / Godot 导出，LOD、碰撞代理齐备                 │
└──────────────────────┴───────────────────────────────────────┘
                       ▼
              游戏可用资产（面数预算内、命名规范）
```

- **核心机制：** 把「资深技术美术的判断」拆成 95 个可路由的专家技能，director 负责拆活与排序，MCP 负责真动手——agent 不再复述教程，而是直接在 Blender 里把活干完。
- **注意边界：** 需要本机装 Blender + BlenderMCP 插件并保持 Blender 运行；meshy-3d 走 Meshy API、耗额度；市场版审核中，现从 GitHub 装。

## 安装 / 使用方式

```bash
# Claude Code
git clone https://github.com/arjun988/blender-skills.git
cp -r blender-skills/.claude/skills /path/to/your/project/.claude/skills/

# Cursor (Windows PowerShell)
git clone https://github.com/arjun988/blender-skills.git
Copy-Item -Recurse -Force "blender-skills\.claude\skills\*" ".cursor\skills\"

# Kiro / Codex：把技能文件夹拷进各自 skills 目录后重启
cp -r blender-skills/.claude/skills/* /path/to/codex/skills/
```

- **再接 Blender MCP（4 步）：** 装 uv → 在 Blender 里装 BlenderMCP 插件 → Blender 侧边栏 N → BlenderMCP → Connect to Claude → 重启 agent。
- **试一句（README 示例）：**「Build a game-ready sci-fi rifle for Unreal Engine, 3k tris, realistic PBR」——director 会自动串 hard-surface → uv-workflow → materials → asset-optimization → export-pipeline。

## 热度数据来源

- GitHub 仓库实测（2026-12-16）：8,131 stars、681 forks、MIT、建仓 2026-07-05、最近推送 2026-12-10（合并 meshy-3d 技能，PR #14）。
- startupcorners.com GitHub Trending 盘点（2026-12-15）：arjun988/blender-skills 单日 +328 星，94 个专家技能（README 现为 95 个，含新加的 meshy-3d）。

## 抖音文案
- 标题：95个技能，指挥Blender
- 正文：blender-skills 把 95 个 Blender 专家技能装进 Cursor / Claude Code / Kiro / Codex，一句话派活，director 自动拆任务，经 MCP 直接在 Blender 里建模、绑骨、导出到 Unity / Unreal / Godot。昨天一天涨 328 星，现 8,131 星。源码在 arjun988/blender-skills。
- 标签：#TopSkills每日推荐 #AI智能体 #开源工具 #Blender
- 发布由用户手动操作。

## YouTube 文案
- Title: 95 Skills Run Blender for You
- Description: blender-skills by arjun988 turns Cursor, Claude Code, Kiro and Codex into a senior technical art team: 95 specialist skills routed by blender-director, executing directly in Blender via MCP — modeling, rigging, lighting and export to Unity, Unreal and Godot. +328 stars in a day, 8,131 stars. Source: arjun988/blender-skills.
- Tags: #TopSkillsDaily #AIAgents #OpenSource #Blender
- 发布由用户手动操作。

## 视频与发布

- X：https://x.com/ITopSkills/status/2134458022860919046
- 抖音：由作者手动发布（视频文件不随仓库分发）
- YouTube：https://www.youtube.com/watch?v=X1vlxzREsAk

*本页内容来自 2026-12-16 前的每日推荐报告原文；星数等热度数据为推荐当日（2026-12-16）实测，星数会持续增长，请以仓库页面实时数据为准。*
